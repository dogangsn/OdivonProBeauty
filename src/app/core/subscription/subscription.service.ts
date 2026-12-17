import { HttpClient } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  SAAS_BEAUTY_PLANS,
  SaasInvoiceRecord,
  SubscriptionCycle,
  SubscriptionPlan,
  SubscriptionPlanId,
  TenantSubscriptionState,
} from './subscription.model';

const STORAGE_KEY = 'odivon_beauty_subscription';
const INVOICES_KEY = 'odivon_beauty_invoices';

interface PublicSaasPricingPlan {
  id: string;
  name: string;
  module: string;
  monthly: number | null;
  yearly: number | null;
}

interface PublicSaasPricingResponse {
  success: boolean;
  data?: {
    currency: 'TRY';
    product: string;
    updatedAt: string;
    plans: PublicSaasPricingPlan[];
  };
}

interface SaasStatusResponse {
  success: boolean;
  data?: {
    membershipStatus?: string;
    subscriptionEndsAt?: string | null;
    trialEndsAt?: string | null;
    daysLeft?: number | null;
    inGrace?: boolean;
    graceDays?: number;
    graceEndsAt?: string | null;
  };
}

interface SaasPaymentApiItem {
  id: string;
  receiptNo: string;
  planId: string;
  billingCycle: SubscriptionCycle;
  amountKurus?: number;
  amount?: number;
  currency?: 'TRY';
  paidAt: string;
  periodStartsAt: string;
  periodEndsAt: string;
}

interface SaasPaymentsResponse {
  success: boolean;
  data?: SaasPaymentApiItem[];
}

/** Fatura/iletişim bilgisi: PayTR ödeme sayfası ve MainApi checkout bunları ister. Kart bilgisi yok. */
export interface CheckoutBuyer {
  name: string;
  surname: string;
  identityNumber: string;
  email: string;
  gsmNumber: string;
  address: string;
  city: string;
}

/** MainApi ödeme oturumu (`/payments/sessions/:id`). */
export interface PaymentSessionInfo {
  id: string;
  status: 'initializing' | 'pending' | 'succeeded' | 'failed' | 'abandoned' | string;
  provider?: string;
  mode?: 'sandbox' | 'live' | null;
  paymentPageUrl?: string | null;
  planId?: string | null;
  billingCycle?: string | null;
  amountKurus?: number;
}

/** Shown until MainApi answers; it never unlocks or locks anything on its own. */
function createUnknownState(): TenantSubscriptionState {
  return {
    membershipStatus: 'active',
    trialEndsAt: null,
    subscriptionEndsAt: null,
    daysLeft: 0,
    isLocked: false,
    planId: 'pro',
    billingCycle: 'monthly',
    inGrace: false,
    lastPayment: null,
  };
}

/**
 * Last state MainApi returned (cached for an offline start). A state this browser made up by
 * itself, such as the old local 14-day trial, is ignored: only the server decides.
 */
function loadStoredState(): TenantSubscriptionState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TenantSubscriptionState & { source?: string };
    if (parsed.source !== 'server') {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/** Re-reads the status from MainApi at most this often while the panel is navigated. */
const STATUS_TTL_MS = 60_000;

function loadStoredInvoices(): SaasInvoiceRecord[] {
  try {
    const raw = localStorage.getItem(INVOICES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return [];
}

@Service()
export class SubscriptionService {
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl.replace(/\/$/, '');

  private readonly plansSignal = signal<readonly SubscriptionPlan[]>(SAAS_BEAUTY_PLANS);
  private readonly stored = loadStoredState();
  private readonly stateSignal = signal<TenantSubscriptionState>(
    this.stored ?? createUnknownState(),
  );
  private readonly invoicesSignal = signal<SaasInvoiceRecord[]>(loadStoredInvoices());
  private readonly loadedSignal = signal(this.stored !== null);
  private statusRequest: Promise<void> | null = null;
  private statusLoadedAt = 0;

  get plans(): readonly SubscriptionPlan[] {
    return this.plansSignal();
  }

  readonly state = this.stateSignal.asReadonly();
  readonly invoices = this.invoicesSignal.asReadonly();
  /** True once MainApi (or its cached answer) told us the status. */
  readonly loaded = this.loadedSignal.asReadonly();

  readonly isLocked = computed(() => {
    const st = this.stateSignal();
    return st.isLocked || st.membershipStatus === 'expired' || st.membershipStatus === 'cancelled';
  });

  readonly isInTrial = computed(() => {
    const st = this.stateSignal();
    return st.membershipStatus === 'trial' && !this.isLocked();
  });

  /** Whole days left (negative once the end date has passed), as MainApi counts them. */
  readonly daysLeft = computed(() => this.stateSignal().daysLeft);

  readonly activePlan = computed<SubscriptionPlan>(() => {
    const st = this.stateSignal();
    return this.plans.find((p) => p.id === st.planId) ?? this.plans[1] ?? SAAS_BEAUTY_PLANS[1];
  });

  readonly statusBadge = computed(() => {
    const st = this.stateSignal();
    if (!this.loadedSignal()) {
      return { text: 'Abonelik bilgisi yükleniyor', color: 'slate', icon: 'schedule' };
    }
    if (this.isLocked()) {
      return { text: 'Süresi Doldu (Kilitli)', color: 'rose', icon: 'lock' };
    }
    if (st.inGrace) {
      return { text: 'Süresi doldu, ek süre içinde', color: 'amber', icon: 'warning' };
    }
    if (st.membershipStatus === 'trial') {
      return {
        text: `Deneme Sürümü (${Math.max(0, st.daysLeft)} gün kaldı)`,
        color: 'amber',
        icon: 'hourglass_top',
      };
    }
    if (st.membershipStatus === 'active') {
      return {
        text: `Aktif Abonelik (${Math.max(0, st.daysLeft)} gün kaldı)`,
        color: 'emerald',
        icon: 'verified',
      };
    }
    return { text: 'Bekliyor', color: 'slate', icon: 'schedule' };
  });

  constructor() {
    this.refreshAll();
  }

  /**
   * Refreshes plans, status, and invoices from the backend API.
   */
  refreshAll(): void {
    this.syncWithBackendPlans();
    void this.syncWithBackendStatus();
    this.syncWithBackendPayments();
  }

  /**
   * Resolves once the status is known. Route guards await it, so an expired center is locked on
   * its first page load instead of after a stale local value let it in.
   */
  async ensureFresh(): Promise<void> {
    if (Date.now() - this.statusLoadedAt < STATUS_TTL_MS) return;
    const request = this.syncWithBackendStatus();
    // A cached answer is good enough to route on; the fresh one updates the menus when it lands.
    if (!this.loadedSignal()) await request;
  }

  /** MainApi refused a request with SUBSCRIPTION_REQUIRED: lock the panel right away. */
  markExpired(): void {
    const current = this.stateSignal();
    if (this.isLocked()) return;
    this.saveState({ ...current, membershipStatus: 'expired', isLocked: true, inGrace: false });
    this.loadedSignal.set(true);
  }

  /**
   * Fetches real live plan pricing from MainApi.
   * Eliminates static price hardcoding.
   */
  syncWithBackendPlans(): void {
    firstValueFrom(
      this.http.get<PublicSaasPricingResponse>(
        `${this.apiBaseUrl}/public/saas-pricing?product=beauty`,
      ),
    )
      .then((res) => {
        const apiPlans = res?.data?.plans;
        if (Array.isArray(apiPlans) && apiPlans.length > 0) {
          const updated = this.plansSignal().map((basePlan) => {
            const matched = apiPlans.find((p) => p.id === basePlan.id);
            if (!matched) return basePlan;
            const monthlyPrice =
              typeof matched.monthly === 'number' ? matched.monthly : basePlan.monthlyPrice;
            const yearlyPrice =
              typeof matched.yearly === 'number' ? matched.yearly : basePlan.yearlyPrice;
            const yearlyMonthlyEquivalent = Math.round(yearlyPrice / 12);
            return {
              ...basePlan,
              name: matched.name?.trim() ? matched.name : basePlan.name,
              monthlyPrice,
              yearlyPrice,
              yearlyMonthlyEquivalent,
            };
          });
          this.plansSignal.set(updated);
        }
      })
      .catch(() => {
        // Keep baseline in case of network disconnect
      });
  }

  /**
   * Syncs subscription status and remaining days from MainApi (`/beauty/saas-billing/status`,
   * the same tenant fields the management panel edits).
   */
  syncWithBackendStatus(): Promise<void> {
    if (this.statusRequest) return this.statusRequest;
    this.statusRequest = firstValueFrom(
      this.http.get<SaasStatusResponse>(`${this.apiBaseUrl}/beauty/saas-billing/status`),
    )
      .then((res) => {
        const statusData = res?.data ?? (res as unknown as SaasStatusResponse['data']);
        if (statusData && statusData.membershipStatus) this.applyServerStatus(statusData);
      })
      .catch(() => {
        // Offline: keep the last server answer. The API still refuses data of an expired center.
      })
      .finally(() => {
        this.statusRequest = null;
      });
    return this.statusRequest;
  }

  /** A fresh read after a change (an in-flight read may predate it). */
  private async reloadStatus(): Promise<void> {
    await this.statusRequest;
    await this.syncWithBackendStatus();
  }

  private applyServerStatus(statusData: NonNullable<SaasStatusResponse['data']>): void {
    const current = this.stateSignal();
    const status = statusData.membershipStatus as TenantSubscriptionState['membershipStatus'];
    const isExp = status === 'expired' || status === 'cancelled';
    const updated: TenantSubscriptionState = {
      ...current,
      membershipStatus: status,
      subscriptionEndsAt: statusData.subscriptionEndsAt ?? null,
      trialEndsAt: statusData.trialEndsAt ?? null,
      daysLeft: typeof statusData.daysLeft === 'number' ? statusData.daysLeft : 0,
      isLocked: isExp,
      inGrace: Boolean(statusData.inGrace),
    };
    this.statusLoadedAt = Date.now();
    this.loadedSignal.set(true);
    this.saveState(updated);
  }

  /**
   * Fetches real payment history and receipts from MainApi.
   */
  syncWithBackendPayments(): void {
    firstValueFrom(
      this.http.get<SaasPaymentsResponse>(`${this.apiBaseUrl}/beauty/saas-billing/payments`),
    )
      .then((res) => {
        const records = res?.data;
        if (Array.isArray(records)) {
          const mapped: SaasInvoiceRecord[] = records.map((p) => ({
            id: p.id || `inv-${Date.now()}`,
            receiptNo: p.receiptNo || 'ODV-REC',
            planId: (p.planId as SubscriptionPlanId) || 'pro',
            planName: this.plans.find((pl) => pl.id === p.planId)?.name ?? p.planId ?? 'Pro',
            billingCycle: p.billingCycle || 'monthly',
            amount: typeof p.amountKurus === 'number' ? p.amountKurus / 100 : (p.amount ?? 0),
            currency: p.currency || 'TRY',
            paidAt: p.paidAt || new Date().toISOString(),
            periodStartsAt: p.periodStartsAt || new Date().toISOString(),
            periodEndsAt: p.periodEndsAt || new Date().toISOString(),
            status: 'paid',
          }));

          if (mapped.length > 0 || this.invoicesSignal().length === 0) {
            this.saveInvoices(mapped);
          }
        }
      })
      .catch(() => {
        // Retain local invoices
      });
  }

  private saveState(updated: TenantSubscriptionState): void {
    this.stateSignal.set(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...updated, source: 'server' }));
    } catch {
      // Ignore storage errors
    }
  }

  private saveInvoices(list: SaasInvoiceRecord[]): void {
    this.invoicesSignal.set(list);
    try {
      localStorage.setItem(INVOICES_KEY, JSON.stringify(list));
    } catch {
      // Ignore
    }
  }

  /**
   * Subscribe and activate a plan via MainApi. Nothing is unlocked locally: the panel only opens
   * once MainApi has recorded the period and reports it in the status.
   */
  async subscribe(
    planId: SubscriptionPlanId,
    cycle: SubscriptionCycle,
    cardHolderName = 'Güzellik Merkezi Sahibi',
  ): Promise<{ success: boolean; receiptNo: string; message?: string }> {
    try {
      const res = await firstValueFrom(
        this.http.post<{ success: boolean; data?: { receiptNo?: string } }>(
          `${this.apiBaseUrl}/beauty/saas-billing/subscribe`,
          { planId, billingCycle: cycle, cardHolderName },
        ),
      );
      await this.reloadStatus();
      this.syncWithBackendPayments();
      return { success: true, receiptNo: res?.data?.receiptNo ?? '' };
    } catch (error) {
      return { success: false, receiptNo: '', message: errorMessage(error) };
    }
  }

  /**
   * Gerçek ödeme: MainApi'de abonelik siparişi açar, ardından platform sağlayıcısında (PayTR)
   * ödeme sayfası başlatır. Kart bilgisi bu panelden hiç geçmez; tutarı MainApi belirler.
   * Dönen `paymentPageUrl` PayTR'nin güvenli ödeme sayfasıdır.
   */
  async startCheckout(
    planId: SubscriptionPlanId,
    cycle: SubscriptionCycle,
    buyer: CheckoutBuyer,
  ): Promise<{ success: true; paymentPageUrl: string; sessionId: string } | { success: false; message: string }> {
    try {
      const order = await firstValueFrom(
        this.http.post<{ success?: boolean; data?: { id: string } } & { id?: string }>(
          `${this.apiBaseUrl}/payments/saas-orders`,
          { planId, billingCycle: cycle },
        ),
      );
      const orderId = order?.data?.id ?? order?.id;
      if (!orderId) return { success: false, message: 'Abonelik siparişi oluşturulamadı.' };
      const checkout = await firstValueFrom(
        this.http.post<{ success?: boolean; data?: PaymentSessionInfo } & Partial<PaymentSessionInfo>>(
          `${this.apiBaseUrl}/payments/checkout`,
          { source: 'saas_subscription', sourceId: orderId, country: 'Turkey', ...buyer },
        ),
      );
      const session = (checkout?.data ?? checkout) as PaymentSessionInfo;
      if (!session?.paymentPageUrl) {
        return { success: false, message: 'Ödeme sayfası açılamadı. Lütfen tekrar deneyin.' };
      }
      return { success: true, paymentPageUrl: session.paymentPageUrl, sessionId: session.id };
    } catch (error) {
      return { success: false, message: checkoutErrorMessage(error) };
    }
  }

  /** Ödeme dönüşünde oturumun durumu; başarılıysa abonelik durumu da yenilenir. */
  async paymentSession(id: string): Promise<PaymentSessionInfo | null> {
    try {
      const res = await firstValueFrom(
        this.http.get<{ success?: boolean; data?: PaymentSessionInfo } & Partial<PaymentSessionInfo>>(
          `${this.apiBaseUrl}/payments/sessions/${encodeURIComponent(id)}`,
        ),
      );
      const session = (res?.data ?? res) as PaymentSessionInfo;
      if (session?.status === 'succeeded') {
        this.statusLoadedAt = 0;
        await this.reloadStatus();
        this.syncWithBackendPayments();
      }
      return session ?? null;
    } catch {
      return null;
    }
  }

  /** Test tool (only where MainApi allows demo billing): ends the trial on the server. */
  async expireTrialSimulate(): Promise<void> {
    await firstValueFrom(
      this.http.post(`${this.apiBaseUrl}/beauty/saas-billing/test/expire-trial`, {}),
    ).catch(() => {});
    await this.reloadStatus();
    await this.router.navigateByUrl('/subscription').catch(() => {});
  }

  /** Test tool (only where MainApi allows demo billing): restarts the 14-day trial on the server. */
  async resetTrialSimulate(): Promise<void> {
    await firstValueFrom(
      this.http.post(`${this.apiBaseUrl}/beauty/saas-billing/test/reset-trial`, {}),
    ).catch(() => {});
    await this.reloadStatus();
  }

  /**
   * Check if a route is accessible. If locked, only /subscription is accessible.
   */
  canAccessRoute(url: string): boolean {
    if (!this.isLocked()) return true;
    return url.startsWith('/subscription') || url.startsWith('/login') || url.startsWith('/pay');
  }
}

function errorMessage(error: unknown): string {
  const body = (error as { error?: { error?: { message?: string }; message?: string } })?.error;
  return body?.error?.message ?? body?.message ?? 'Abonelik başlatılamadı. Lütfen tekrar deneyin.';
}

function checkoutErrorMessage(error: unknown): string {
  const raw = errorMessage(error);
  if (/not available yet/i.test(raw)) {
    return 'Online ödeme şu anda kullanılamıyor. Lütfen destek ekibimizle iletişime geçin.';
  }
  if (/already being processed/i.test(raw)) {
    return 'Bu sipariş için bir ödeme zaten başlatıldı. Birkaç saniye sonra tekrar deneyin.';
  }
  if (/identityNumber/i.test(raw)) return 'T.C. kimlik / vergi numarası 11 haneli olmalıdır.';
  if (/email/i.test(raw)) return 'Geçerli bir e-posta adresi girin.';
  return raw === 'Abonelik başlatılamadı. Lütfen tekrar deneyin.'
    ? 'Ödeme başlatılamadı. Lütfen tekrar deneyin.'
    : raw;
}
