import { Component, computed, effect, inject, resource, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AiAssistantApi, AiAssistantStatus } from '../../core/ai-assistant/ai-assistant.service';
import { BranchService } from '../../core/branch.service';
import { errorMessage } from '../../core/booking/online-booking.service';
import { PageHeader } from '../../shared/page-header/page-header';
import { Loader } from '../../shared/loader/loader';
import { AiChat, AiChatSender } from './ai-chat';

/** Salon paneli: AI randevu asistanı ayarları, WhatsApp bağlantısı ve test sohbeti. */
@Component({
  selector: 'app-ai-assistant',
  imports: [PageHeader, Loader, AiChat, RouterLink],
  templateUrl: './ai-assistant.html',
})
export class AiAssistantPage {
  private readonly api = inject(AiAssistantApi);
  protected readonly branchService = inject(BranchService);

  protected readonly branchId = signal('');
  protected readonly status = signal<AiAssistantStatus | null>(null);
  protected readonly instructions = signal('');
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  protected readonly notice = signal('');
  protected readonly createBookings = signal(false);
  protected readonly phoneNumberId = signal('');
  protected readonly displayPhone = signal('');
  protected readonly webhookUrl = AiAssistantApi.webhookUrl();
  private readonly chat = viewChild(AiChat);

  protected readonly branches = resource({ loader: () => this.branchService.ensureBranches() });
  private readonly loaded = resource({
    params: () => this.branchId() || undefined,
    loader: ({ params }) => this.api.status(params),
  });
  protected readonly loading = computed(() => this.loaded.isLoading() && !this.status());
  protected readonly loadError = computed(() =>
    this.loaded.error() ? errorMessage(this.loaded.error()) : '',
  );
  protected readonly ready = computed(() => {
    const s = this.status();
    return Boolean(s?.aiConfigured && s.slug);
  });

  protected readonly sendTest: AiChatSender = (message, conversationId) =>
    this.api.testChat({
      branchId: this.branchId(),
      message,
      conversationId,
      createBookings: this.createBookings(),
    });

  constructor() {
    effect(() => {
      const list = this.branches.hasValue() ? this.branches.value() : [];
      if (!this.branchId() && list.length) {
        this.branchId.set(this.branchService.activeBranchId() || list[0].id);
      }
    });
    effect(() => {
      if (this.loaded.hasValue()) {
        const value = this.loaded.value();
        this.status.set(value);
        this.instructions.set(value.settings.instructions);
        this.phoneNumberId.set(value.whatsapp.number?.phoneNumberId ?? '');
        this.displayPhone.set(value.whatsapp.number?.displayPhone ?? '');
      }
    });
  }

  protected changeBranch(event: Event): void {
    this.status.set(null);
    this.error.set('');
    this.chat()?.reset();
    this.branchId.set((event.target as HTMLSelectElement).value);
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected checked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  protected toggle(): Promise<void> {
    return this.run(async () => {
      const settings = await this.api.saveSettings({
        branchId: this.branchId(),
        enabled: !this.status()?.settings.enabled,
      });
      this.patch({ settings });
      this.notice.set(settings.enabled ? 'Asistan müşterilere açıldı.' : 'Asistan kapatıldı.');
    });
  }

  protected saveInstructions(): Promise<void> {
    return this.run(async () => {
      const settings = await this.api.saveSettings({
        branchId: this.branchId(),
        instructions: this.instructions(),
      });
      this.patch({ settings });
      this.notice.set('Talimatlar kaydedildi.');
    });
  }

  protected linkWhatsapp(): Promise<void> {
    const phoneNumberId = this.phoneNumberId().trim();
    if (!/^\d{6,30}$/.test(phoneNumberId)) {
      this.error.set('Phone number ID sadece rakamlardan oluşur (Meta > WhatsApp > API Setup).');
      return Promise.resolve();
    }
    return this.run(async () => {
      const number = await this.api.linkWhatsapp({
        branchId: this.branchId(),
        phoneNumberId,
        displayPhone: this.displayPhone().trim() || undefined,
      });
      const current = this.status();
      if (current) this.patch({ whatsapp: { ...current.whatsapp, number } });
      this.notice.set('WhatsApp numarası bu şubeye bağlandı.');
    });
  }

  protected unlinkWhatsapp(): Promise<void> {
    if (!window.confirm('WhatsApp numarasının bağlantısı kaldırılsın mı?'))
      return Promise.resolve();
    return this.run(async () => {
      await this.api.unlinkWhatsapp(this.branchId());
      const current = this.status();
      if (current) this.patch({ whatsapp: { ...current.whatsapp, number: null } });
      this.phoneNumberId.set('');
      this.displayPhone.set('');
      this.notice.set('WhatsApp bağlantısı kaldırıldı.');
    });
  }

  protected resetChat(): void {
    this.chat()?.reset();
  }

  protected async copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      this.notice.set('Kopyalandı.');
    } catch {
      window.prompt('Kopyalayın:', text);
    }
  }

  private patch(change: Partial<AiAssistantStatus>): void {
    const current = this.status();
    if (current) this.status.set({ ...current, ...change });
  }

  private async run(work: () => Promise<void>): Promise<void> {
    this.saving.set(true);
    this.error.set('');
    this.notice.set('');
    try {
      await work();
    } catch (error) {
      this.error.set(errorMessage(error));
    } finally {
      this.saving.set(false);
    }
  }
}
