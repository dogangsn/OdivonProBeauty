import { DOCUMENT } from '@angular/common';
import { Service, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClient } from '../api-client';
import { BeautyRecord } from '../beauty.model';
import { BranchService } from '../branch.service';
import {
  INITIAL_SMS_LOGS,
  INITIAL_SMS_PROVIDERS,
  INITIAL_SMS_TEMPLATES,
} from './sms-demo-data';
import {
  SmsGatewayStatus,
  SmsLog,
  SmsLogStatus,
  SmsProvider,
  SmsProviderId,
  SmsStats,
  SmsTemplate,
} from './sms.model';

// v2: eski demo kayıtları (sahte bakiye ve gönderimler) tarayıcıdan geri yüklenmesin.
const STORAGE_KEY_PROVIDERS = 'odivon:sms:v2:providers';
const STORAGE_KEY_TEMPLATES = 'odivon:sms:v2:templates';
const STORAGE_KEY_LOGS = 'odivon:sms:v2:logs';

interface SendResponse {
  ok: boolean;
  error: string | null;
  log: BeautyRecord;
}

interface TestResponse {
  ok: boolean;
  balance: number | null;
  message: string | null;
  testedAt: string;
}

@Service()
export class SmsService {
  private readonly api = inject(ApiClient);
  private readonly branchService = inject(BranchService);
  private readonly document = inject(DOCUMENT);

  // Core State Signals
  readonly loading = signal<boolean>(false);
  readonly isSyncing = signal<boolean>(false);
  readonly lastSyncedAt = signal<string | null>(null);

  readonly providers = signal<SmsProvider[]>(INITIAL_SMS_PROVIDERS);
  readonly templates = signal<SmsTemplate[]>(INITIAL_SMS_TEMPLATES);
  readonly logs = signal<SmsLog[]>(INITIAL_SMS_LOGS);
  /** Otomatik SMS'in gerçekten gidip gidemeyeceği (MainApi'nin cevabı). */
  readonly gatewayStatus = signal<SmsGatewayStatus | null>(null);

  // Derived: Default Provider
  readonly defaultProvider = computed<SmsProvider>(() => {
    return this.providers().find((p) => p.isDefault) ?? this.providers()[0];
  });

  // Derived: Dynamic KPI Statistics
  readonly stats = computed<SmsStats>(() => {
    const logsList = this.logs();
    const providersList = this.providers();

    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = now.getMonth();

    const sentThisMonth = logsList.filter((l) => {
      if (!l.sentAt) return false;
      const d = new Date(l.sentAt);
      return !isNaN(d.getTime()) && d.getFullYear() === curYear && d.getMonth() === curMonth;
    }).length;

    const deliveredCount = logsList.filter((l) => l.status === 'delivered').length;
    const deliveredRate =
      logsList.length > 0 ? Math.round((deliveredCount / logsList.length) * 100) : 0;

    const totalCredits = providersList.reduce((sum, p) => sum + (p.balance || 0), 0);
    const activeCount = providersList.filter((p) => p.isActive).length;

    return {
      totalSentThisMonth: sentThisMonth,
      deliveredRate,
      totalCreditsRemaining: totalCredits,
      activeProvidersCount: activeCount,
    };
  });

  constructor() {
    this.restoreFromLocal();
    void this.syncRemote();
  }

  // --- Local Storage Persistence ---

  private saveToLocal<T>(key: string, data: T): void {
    try {
      const storage = this.document.defaultView?.localStorage;
      if (storage) {
        storage.setItem(key, JSON.stringify(data));
      }
    } catch {
      // Ignore quota or disabled local storage errors
    }
  }

  private restoreFromLocal(): void {
    try {
      const storage = this.document.defaultView?.localStorage;
      if (!storage) return;

      const rawProv = storage.getItem(STORAGE_KEY_PROVIDERS);
      if (rawProv) {
        const parsed = JSON.parse(rawProv) as SmsProvider[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.providers.set(parsed);
        }
      }

      const rawTmpl = storage.getItem(STORAGE_KEY_TEMPLATES);
      if (rawTmpl) {
        const parsed = JSON.parse(rawTmpl) as SmsTemplate[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.templates.set(parsed);
        }
      }

      const rawLogs = storage.getItem(STORAGE_KEY_LOGS);
      if (rawLogs) {
        const parsed = JSON.parse(rawLogs) as SmsLog[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.logs.set(parsed);
        }
      }
    } catch {
      // Ignore bad json
    }
  }

  // --- Remote Synchronization with MainApi ---

  async syncRemote(): Promise<void> {
    this.loading.set(true);
    this.isSyncing.set(true);

    try {
      const [providersRes, templatesRes, logsRes, statusRes] = await Promise.all([
        firstValueFrom(this.api.list<BeautyRecord>('sms-providers', { limit: 100 })).catch(
          () => null,
        ),
        firstValueFrom(this.api.list<BeautyRecord>('sms-templates', { limit: 100 })).catch(
          () => null,
        ),
        firstValueFrom(this.api.list<BeautyRecord>('sms-logs', { limit: 100 })).catch(
          () => null,
        ),
        firstValueFrom(this.api.request<SmsGatewayStatus>('GET', 'beauty/sms/status')).catch(
          () => null,
        ),
      ]);
      this.gatewayStatus.set(statusRes?.data ?? null);

      // 1. Providers
      const remoteProv = providersRes?.data ?? [];
      if (remoteProv.length === 0) {
        await this.seedInitialProviders();
      } else {
        this.reconcileProviders(remoteProv);
      }

      // 2. Templates
      const remoteTmpl = templatesRes?.data ?? [];
      if (remoteTmpl.length === 0) {
        await this.seedInitialTemplates();
      } else {
        this.reconcileTemplates(remoteTmpl);
      }

      // 3. Logs
      const remoteLogs = logsRes?.data ?? [];
      if (remoteLogs.length > 0) {
        this.reconcileLogs(remoteLogs);
      }

      this.lastSyncedAt.set(new Date().toISOString());
    } catch (err) {
      console.warn('MainApi SMS senkronizasyonu gerçekleştirilemedi:', err);
    } finally {
      this.loading.set(false);
      this.isSyncing.set(false);
    }
  }

  // --- Seeding Initial Records to MainApi ---

  private async seedInitialProviders(): Promise<void> {
    const seededList: SmsProvider[] = [];
    for (const prov of INITIAL_SMS_PROVIDERS) {
      try {
        const payload: Record<string, unknown> = {
          providerId: prov.id,
          providerName: prov.name,
          isActive: prov.isActive,
          isDefault: prov.isDefault,
          originator: prov.originator,
          balance: prov.balance,
          tagline: prov.tagline,
          badge: prov.badge ?? null,
          username: prov.credentials.username ?? null,
          password: prov.credentials.password ?? null,
          apiKey: prov.credentials.apiKey ?? null,
          apiSecret: prov.credentials.apiSecret ?? null,
          accountSid: prov.credentials.accountSid ?? null,
          authToken: prov.credentials.authToken ?? null,
          lastTestedAt: prov.lastTestedAt ?? null,
          lastTestStatus: prov.lastTestStatus ?? null,
        };

        const res = await firstValueFrom(
          this.api.create<BeautyRecord>('sms-providers', { data: payload }),
        ).catch(() => null);

        seededList.push({
          ...prov,
          firestoreDocId: res?.data?.id ?? undefined,
        });
      } catch {
        seededList.push(prov);
      }
    }

    if (seededList.length > 0) {
      // Seed sırasında kullanıcı bir şeyi değiştirmiş olabilir: yalnızca doc id'lerini ekle.
      const ids = new Map(seededList.map((p) => [p.id, p.firestoreDocId]));
      this.providers.update((list) =>
        list.map((p) => ({ ...p, firestoreDocId: p.firestoreDocId ?? ids.get(p.id) })),
      );
      this.saveToLocal(STORAGE_KEY_PROVIDERS, this.providers());
    }
  }

  private async seedInitialTemplates(): Promise<void> {
    const seededList: SmsTemplate[] = [];
    for (const tmpl of INITIAL_SMS_TEMPLATES) {
      try {
        const payload: Record<string, unknown> = {
          templateKey: tmpl.key,
          title: tmpl.title,
          content: tmpl.content,
          isAutoSend: tmpl.isAutoSend,
          triggerEvent: tmpl.triggerEvent,
          timingHours: tmpl.timingHours ?? null,
          defaultSenderTitle: tmpl.defaultSenderTitle ?? 'ODIVONPRO',
          category: tmpl.category,
          description: tmpl.description,
        };

        const res = await firstValueFrom(
          this.api.create<BeautyRecord>('sms-templates', { data: payload }),
        ).catch(() => null);

        seededList.push({
          ...tmpl,
          firestoreDocId: res?.data?.id ?? undefined,
        });
      } catch {
        seededList.push(tmpl);
      }
    }

    if (seededList.length > 0) {
      const ids = new Map(seededList.map((t) => [t.id, t.firestoreDocId]));
      this.templates.update((list) =>
        list.map((t) => ({ ...t, firestoreDocId: t.firestoreDocId ?? ids.get(t.id) })),
      );
      this.saveToLocal(STORAGE_KEY_TEMPLATES, this.templates());
    }
  }

  // --- Reconciliation Helpers ---

  private reconcileProviders(remoteList: BeautyRecord[]): void {
    const currentList = this.providers();
    const updated: SmsProvider[] = [];

    for (const row of remoteList) {
      const pId = (row['providerId'] as SmsProviderId) || (row.id as SmsProviderId);
      const defaultMeta = INITIAL_SMS_PROVIDERS.find((p) => p.id === pId);
      const existing = currentList.find((p) => p.id === pId);

      const verifiedAt = (row['credentialsVerifiedAt'] as string) || undefined;
      const prov: SmsProvider = {
        id: pId,
        firestoreDocId: row.id,
        name: (row['providerName'] as string) || (row['name'] as string) || defaultMeta?.name || 'SMS Sağlayıcı',
        tagline: defaultMeta?.tagline || (row['tagline'] as string) || '',
        badge: defaultMeta?.badge,
        originator: (row['originator'] as string) ?? '',
        isActive: typeof row['isActive'] === 'boolean' ? row['isActive'] : existing?.isActive ?? false,
        isDefault: typeof row['isDefault'] === 'boolean' ? row['isDefault'] : existing?.isDefault ?? false,
        // Bakiye yalnızca sağlayıcıdan doğrulanınca anlamlı; eski demo bakiyeleri gösterilmez.
        balance: verifiedAt && typeof row['balance'] === 'number' ? row['balance'] : 0,
        lastTestedAt: (row['lastTestedAt'] as string) || undefined,
        lastTestStatus: verifiedAt
          ? 'success'
          : row['lastTestStatus'] === 'failed' && row['lastTestMessage']
            ? 'failed'
            : 'untested',
        lastTestMessage: (row['lastTestMessage'] as string) || undefined,
        verifiedAt,
        credentials: {
          username: (row['username'] as string) || undefined,
          password: (row['password'] as string) || undefined,
          apiKey: (row['apiKey'] as string) || undefined,
          apiSecret: (row['apiSecret'] as string) || undefined,
          accountSid: (row['accountSid'] as string) || undefined,
          authToken: (row['authToken'] as string) || undefined,
        },
      };

      updated.push(prov);
    }

    // Ensure any standard providers not in remote are preserved
    for (const initP of INITIAL_SMS_PROVIDERS) {
      if (!updated.some((p) => p.id === initP.id)) {
        updated.push(initP);
      }
    }

    this.providers.set(updated);
    this.saveToLocal(STORAGE_KEY_PROVIDERS, updated);
  }

  private reconcileTemplates(remoteList: BeautyRecord[]): void {
    const currentList = this.templates();
    const updated: SmsTemplate[] = [];

    for (const row of remoteList) {
      const tKey = (row['templateKey'] as string) || (row['key'] as string) || row.id;
      const defaultMeta = INITIAL_SMS_TEMPLATES.find((t) => t.key === tKey);
      const existing = currentList.find((t) => t.key === tKey);

      const tmpl: SmsTemplate = {
        id: (row['id'] as string) || existing?.id || tKey,
        firestoreDocId: row.id,
        key: tKey,
        title: (row['title'] as string) || defaultMeta?.title || 'Şablon',
        description: (row['description'] as string) || defaultMeta?.description || '',
        category: (row['category'] as SmsTemplate['category']) || defaultMeta?.category || 'appointment',
        content: (row['content'] as string) || defaultMeta?.content || '',
        isAutoSend: typeof row['isAutoSend'] === 'boolean' ? row['isAutoSend'] : defaultMeta?.isAutoSend ?? true,
        triggerEvent: (row['triggerEvent'] as string) || defaultMeta?.triggerEvent || '',
        timingHours: typeof row['timingHours'] === 'number' ? row['timingHours'] : defaultMeta?.timingHours,
        defaultSenderTitle: (row['defaultSenderTitle'] as string) || defaultMeta?.defaultSenderTitle || 'ODIVONPRO',
        channel: row['channel'] === 'whatsapp' ? 'whatsapp' : 'sms',
        whatsappTemplate: (row['whatsappTemplate'] as string) || undefined,
      };

      updated.push(tmpl);
    }

    for (const initT of INITIAL_SMS_TEMPLATES) {
      if (!updated.some((t) => t.key === initT.key)) {
        updated.push(initT);
      }
    }

    this.templates.set(updated);
    this.saveToLocal(STORAGE_KEY_TEMPLATES, updated);
  }

  private reconcileLogs(remoteList: BeautyRecord[]): void {
    const updated = this.mapLogs(remoteList);
    updated.sort((a, b) => b.sentAt.localeCompare(a.sentAt));
    this.logs.set(updated);
    this.saveToLocal(STORAGE_KEY_LOGS, updated);
  }

  private mapLogs(remoteList: BeautyRecord[]): SmsLog[] {
    return remoteList.map((row) => ({
      id: row.id,
      firestoreDocId: row.id,
      recipientPhone: (row['recipientPhone'] as string) || '',
      recipientName: (row['recipientName'] as string) || 'Alıcı',
      messageContent: (row['messageContent'] as string) || '',
      providerId: (row['providerId'] as string) || '',
      providerName: (row['providerName'] as string) || 'SMS Sağlayıcı',
      senderTitle: (row['senderTitle'] as string) || 'ODIVONPRO',
      sentAt: (row['sentAt'] as string) || (row['createdAt'] as string) || new Date().toISOString(),
      status: (row['status'] as SmsLogStatus) || 'delivered',
      smsCount: typeof row['smsCount'] === 'number' ? row['smsCount'] : 1,
      templateTitle: (row['templateTitle'] as string) || undefined,
      templateKey: (row['templateKey'] as string) || undefined,
      branchId: (row['branchId'] as string) || undefined,
      customerId: (row['customerId'] as string) || undefined,
      appointmentId: (row['appointmentId'] as string) || undefined,
      error: (row['error'] as string) || undefined,
    }));
  }

  // --- CRUD Operations for Providers ---

  async saveProviderConfig(
    providerId: SmsProviderId,
    config: {
      originator: string;
      credentials: SmsProvider['credentials'];
    },
  ): Promise<void> {
    const current = this.providers().find((p) => p.id === providerId);
    if (!current) return;
    // Bilgiler değişince eski doğrulama geçersiz: otomatik SMS yeniden testten sonra açılır.
    const prov: SmsProvider = {
      ...current,
      originator: config.originator,
      credentials: { ...config.credentials },
      verifiedAt: undefined,
      lastTestStatus: 'untested',
      lastTestMessage: undefined,
      balance: 0,
    };
    this.providers.update((list) => list.map((p) => (p.id === providerId ? prov : p)));
    this.saveToLocal(STORAGE_KEY_PROVIDERS, this.providers());

    const payload: Record<string, unknown> = {
      providerId: prov.id,
      providerName: prov.name,
      isActive: prov.isActive,
      isDefault: prov.isDefault,
      originator: prov.originator,
      username: prov.credentials.username ?? null,
      password: prov.credentials.password ?? null,
      apiKey: prov.credentials.apiKey ?? null,
      apiSecret: prov.credentials.apiSecret ?? null,
      accountSid: prov.credentials.accountSid ?? null,
      authToken: prov.credentials.authToken ?? null,
      credentialsVerifiedAt: null,
      lastTestStatus: 'untested',
      lastTestMessage: null,
    };

    if (prov.firestoreDocId) {
      await firstValueFrom(this.api.update('sms-providers', prov.firestoreDocId, { data: payload }));
    } else {
      const res = await firstValueFrom(this.api.create<BeautyRecord>('sms-providers', { data: payload }));
      if (res?.data?.id) {
        this.providers.update((list) =>
          list.map((p) => (p.id === providerId ? { ...p, firestoreDocId: res.data.id } : p)),
        );
        this.saveToLocal(STORAGE_KEY_PROVIDERS, this.providers());
      }
    }
  }

  /** Kayıtlı bilgilerle sağlayıcıya bakiye sorar; başarılıysa sağlayıcı otomatik SMS için doğrulanır. */
  async testProviderConnection(providerId: SmsProviderId): Promise<{ ok: boolean; message: string }> {
    let result: TestResponse;
    try {
      const res = await firstValueFrom(
        this.api.request<TestResponse>('POST', 'beauty/sms/test-provider', { providerId }),
      );
      result = res.data;
    } catch (error) {
      return { ok: false, message: this.errorText(error, 'Bağlantı test edilemedi.') };
    }

    this.providers.update((list) =>
      list.map((p) =>
        p.id === providerId
          ? {
              ...p,
              lastTestedAt: result.testedAt,
              lastTestStatus: result.ok ? 'success' : 'failed',
              lastTestMessage: result.message ?? undefined,
              verifiedAt: result.ok ? result.testedAt : undefined,
              balance: result.ok && typeof result.balance === 'number' ? result.balance : 0,
            }
          : p,
      ),
    );
    this.saveToLocal(STORAGE_KEY_PROVIDERS, this.providers());
    const tested = this.providers().find((p) => p.id === providerId);
    if (result.ok && tested && !tested.isActive) await this.toggleProviderActive(providerId);
    // İlk doğrulanan sağlayıcı, başka varsayılan doğrulanmamışsa varsayılan olur.
    const currentDefault = this.providers().find((p) => p.isDefault);
    if (result.ok && (!currentDefault || !currentDefault.verifiedAt)) await this.setDefaultProvider(providerId);
    void this.refreshStatus();
    return {
      ok: result.ok,
      message: result.message || (result.ok ? 'Bağlantı doğrulandı.' : 'Sağlayıcı bilgileri doğrulanamadı.'),
    };
  }

  async refreshStatus(): Promise<void> {
    const res = await firstValueFrom(
      this.api.request<SmsGatewayStatus>('GET', 'beauty/sms/status'),
    ).catch(() => null);
    if (res?.data) this.gatewayStatus.set(res.data);
  }

  async setDefaultProvider(providerId: SmsProviderId): Promise<void> {
    this.providers.update((list) =>
      list.map((p) => ({
        ...p,
        isDefault: p.id === providerId,
        isActive: p.id === providerId ? true : p.isActive,
      })),
    );

    this.saveToLocal(STORAGE_KEY_PROVIDERS, this.providers());

    // Update backend for providers
    for (const p of this.providers()) {
      if (p.firestoreDocId) {
        void firstValueFrom(
          this.api.update('sms-providers', p.firestoreDocId, {
            data: {
              isDefault: p.isDefault,
              isActive: p.isActive,
            },
          }),
        ).catch(() => null);
      }
    }
  }

  async toggleProviderActive(providerId: SmsProviderId): Promise<void> {
    const prov = this.providers().find((p) => p.id === providerId);
    if (!prov) return;
    if (prov.isDefault && prov.isActive) return; // Cannot disable active default

    const newActiveState = !prov.isActive;
    this.providers.update((list) =>
      list.map((p) => (p.id === providerId ? { ...p, isActive: newActiveState } : p)),
    );

    this.saveToLocal(STORAGE_KEY_PROVIDERS, this.providers());

    if (prov.firestoreDocId) {
      await firstValueFrom(
        this.api.update('sms-providers', prov.firestoreDocId, {
          data: { isActive: newActiveState },
        }),
      ).catch(() => null);
    }
  }


  // --- Test & Direct SMS Sending (MainApi üzerinden gerçek gönderim) ---

  /** Seçilen sağlayıcıdan gerçek test SMS'i; başarısızsa hata mesajıyla reddedilir. */
  async sendTestSms(providerId: SmsProviderId, phone: string, message: string): Promise<SmsLog> {
    return this.send({
      phone,
      message,
      name: 'Test Alıcısı',
      templateTitle: 'Bağlantı Test Mesajı',
      providerId,
    });
  }

  async sendDirectSms(options: {
    phone: string;
    name?: string;
    message: string;
    templateKey?: string;
    customerId?: string;
    smsCount?: number;
  }): Promise<SmsLog> {
    return this.send({
      phone: options.phone,
      message: options.message,
      name: options.name,
      templateKey: options.templateKey,
      templateTitle: 'Doğrudan Gönderim',
      customerId: options.customerId,
    });
  }

  private async send(body: {
    phone: string;
    message: string;
    name?: string;
    templateKey?: string;
    templateTitle?: string;
    customerId?: string;
    providerId?: string;
  }): Promise<SmsLog> {
    const branchId =
      this.branchService.activeBranchId() || this.branchService.currentBranch()?.id || undefined;
    let res: SendResponse;
    try {
      res = (
        await firstValueFrom(
          this.api.request<SendResponse>('POST', 'beauty/sms/send', {
            ...body,
            phone: body.phone.trim(),
            message: body.message.trim(),
            branchId,
          }),
        )
      ).data;
    } catch (error) {
      throw new Error(this.errorText(error, 'SMS gönderilemedi.'));
    }
    const [log] = this.mapLogs([res.log]);
    if (log) {
      this.logs.update((list) => [log, ...list]);
      this.saveToLocal(STORAGE_KEY_LOGS, this.logs());
    }
    if (!res.ok) throw new Error(res.error || 'SMS gönderilemedi.');
    return log;
  }

  private errorText(error: unknown, fallback: string): string {
    const body = (error as { error?: { message?: string | string[] } })?.error;
    const message = Array.isArray(body?.message) ? body?.message[0] : body?.message;
    if (message) return message;
    return error instanceof Error && error.message ? error.message : fallback;
  }

  // --- Template Operations ---

  async saveTemplate(
    templateId: string,
    updates: {
      title: string;
      content: string;
      isAutoSend: boolean;
      defaultSenderTitle: string;
      channel?: 'sms' | 'whatsapp';
      whatsappTemplate?: string;
    },
  ): Promise<void> {
    let targetDocId: string | undefined;

    this.templates.update((list) =>
      list.map((t) => {
        if (t.id === templateId || t.key === templateId) {
          targetDocId = t.firestoreDocId;
          return {
            ...t,
            title: updates.title.trim() || t.title,
            content: updates.content.trim() || t.content,
            isAutoSend: updates.isAutoSend,
            defaultSenderTitle: updates.defaultSenderTitle.trim() || 'ODIVONPRO',
            channel: updates.channel ?? t.channel ?? 'sms',
            whatsappTemplate: updates.whatsappTemplate?.trim() || undefined,
          };
        }
        return t;
      }),
    );

    this.saveToLocal(STORAGE_KEY_TEMPLATES, this.templates());

    const tmpl = this.templates().find((t) => t.id === templateId || t.key === templateId);
    if (!tmpl) return;

    const payload: Record<string, unknown> = {
      templateKey: tmpl.key,
      title: tmpl.title,
      content: tmpl.content,
      isAutoSend: tmpl.isAutoSend,
      triggerEvent: tmpl.triggerEvent,
      timingHours: tmpl.timingHours ?? null,
      defaultSenderTitle: tmpl.defaultSenderTitle ?? 'ODIVONPRO',
      category: tmpl.category,
      description: tmpl.description,
      channel: tmpl.channel ?? 'sms',
      whatsappTemplate: tmpl.whatsappTemplate ?? null,
    };

    if (targetDocId) {
      await firstValueFrom(
        this.api.update('sms-templates', targetDocId, { data: payload }),
      ).catch(() => null);
    } else {
      const res = await firstValueFrom(
        this.api.create<BeautyRecord>('sms-templates', { data: payload }),
      ).catch(() => null);
      if (res?.data?.id) {
        this.templates.update((list) =>
          list.map((t) => (t.id === templateId ? { ...t, firestoreDocId: res.data.id } : t)),
        );
        this.saveToLocal(STORAGE_KEY_TEMPLATES, this.templates());
      }
    }
  }

  async toggleTemplateAutoSend(templateId: string): Promise<void> {
    const tmpl = this.templates().find((t) => t.id === templateId || t.key === templateId);
    if (!tmpl) return;

    const newAutoSend = !tmpl.isAutoSend;
    this.templates.update((list) =>
      list.map((t) => (t.id === tmpl.id ? { ...t, isAutoSend: newAutoSend } : t)),
    );

    this.saveToLocal(STORAGE_KEY_TEMPLATES, this.templates());

    if (tmpl.firestoreDocId) {
      await firstValueFrom(
        this.api.update('sms-templates', tmpl.firestoreDocId, {
          data: { isAutoSend: newAutoSend },
        }),
      ).catch(() => null);
    }
  }
}
