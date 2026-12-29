import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, registerLocaleData } from '@angular/common';
import localeTr from '@angular/common/locales/tr';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { BranchService } from '../../core/branch.service';
import {
  PaymentLink,
  PaymentLinkStats,
  PaymentLinkType,
  buildWhatsAppShareUrl,
} from '../../core/payment-link/payment-link.model';
import {
  DepositPolicy,
  IyzicoKeysView,
  OnlinePaymentsApi,
} from '../../core/payment-link/online-payments.service';
import { PageHeader } from '../../shared/page-header/page-header';

registerLocaleData(localeTr);

const DEFAULT_POLICY: DepositPolicy = {
  enabled: false,
  mode: 'fixed',
  fixedAmount: 250,
  percent: 20,
  holdMinutes: 30,
  freeCancelHours: 24,
  lateCancelFeePercent: 100,
  note: '',
};

/** Real payment links (/pay/<code>), the salon's iyzico keys and the online deposit policy. */
@Component({
  selector: 'app-payment-links',
  imports: [CurrencyPipe, DatePipe, FormsModule, PageHeader],
  templateUrl: './payment-links.html',
  styleUrl: './payment-links.css',
})
export class PaymentLinks {
  private readonly api = inject(OnlinePaymentsApi);
  private readonly branches = inject(BranchService);

  readonly paymentLinks = signal<PaymentLink[]>([]);
  readonly loading = signal<boolean>(true);
  readonly loadError = signal<string | null>(null);

  // Settings
  readonly keys = signal<IyzicoKeysView | null>(null);
  readonly policy = signal<DepositPolicy>({ ...DEFAULT_POLICY });
  readonly termsText = signal<string>('');
  readonly cardReady = computed(() => {
    const k = this.keys();
    return Boolean(k?.configured && k.enabled);
  });
  readonly isSettingsOpen = signal<boolean>(false);
  readonly keyApi = signal<string>('');
  readonly keySecret = signal<string>('');
  readonly keyMode = signal<'sandbox' | 'live'>('sandbox');
  readonly keyEnabled = signal<boolean>(true);
  readonly savingKeys = signal<boolean>(false);
  readonly savingPolicy = signal<boolean>(false);

  // Filters
  readonly statusFilter = signal<string>('all');
  readonly searchQuery = signal<string>('');

  // Create modal
  readonly isCreateModalOpen = signal<boolean>(false);
  readonly creating = signal<boolean>(false);
  readonly newCustomerName = signal<string>('');
  readonly newCustomerPhone = signal<string>('');
  readonly newCustomerEmail = signal<string>('');
  readonly newPaymentType = signal<PaymentLinkType>('deposit');
  readonly newAmount = signal<number>(500);
  readonly newTitle = signal<string>('Randevu Ön Ödemesi / Kaporası');
  readonly newDescription = signal<string>('Randevu saatinizin rezerve edilmesi için kapora.');
  readonly newExpiresInHours = signal<number>(24);

  readonly branchId = computed(() => this.branches.currentBranch()?.id ?? '');
  readonly branchName = computed(() => this.branches.currentBranch()?.name ?? 'Şube');
  readonly origin = typeof window !== 'undefined' ? window.location.origin : '';

  readonly filteredLinks = computed(() => {
    const status = this.statusFilter();
    const query = this.searchQuery().toLocaleLowerCase('tr').trim();
    return this.paymentLinks().filter((link) => {
      const matchStatus = status === 'all' || link.status === status;
      const matchQuery =
        !query ||
        (link.customerName ?? '').toLocaleLowerCase('tr').includes(query) ||
        (link.linkCode ?? '').toLocaleLowerCase('tr').includes(query) ||
        (link.customerPhone ?? '').includes(query) ||
        (link.title ?? '').toLocaleLowerCase('tr').includes(query);
      return matchStatus && matchQuery;
    });
  });

  readonly stats = computed<PaymentLinkStats>(() => {
    const links = this.paymentLinks();
    const paid = links.filter((l) => l.status === 'paid');
    const open = links.filter((l) => l.status === 'pending' || l.status === 'viewed');
    const closed = links.filter((l) => l.status !== 'pending' && l.status !== 'viewed');
    return {
      totalGeneratedCount: links.length,
      totalPaidAmount: paid.reduce((sum, l) => sum + Number(l.amount || 0), 0),
      pendingAmount: open.reduce((sum, l) => sum + Number(l.amount || 0), 0),
      conversionRatePercent: closed.length ? Math.round((paid.length / closed.length) * 100) : 0,
      noShowPreventionPercent: 0,
      averageCheckoutSeconds: 0,
    };
  });

  readonly paidDepositCount = computed(
    () => this.paymentLinks().filter((l) => l.status === 'paid' && l.paymentType === 'deposit').length,
  );

  readonly pendingLinksCount = computed(
    () => this.paymentLinks().filter((l) => l.status === 'pending' || l.status === 'viewed').length,
  );

  constructor() {
    void this.load();
  }

  async load(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(null);
    try {
      await this.branches.ensureBranches();
      const branchId = this.branchId();
      const [links, keys, policy] = await Promise.all([
        this.api.links(branchId || undefined),
        this.api.keys().catch(() => null),
        branchId ? this.api.policy(branchId).catch(() => null) : Promise.resolve(null),
      ]);
      this.paymentLinks.set(links);
      this.keys.set(keys);
      if (keys) {
        this.keyMode.set(keys.mode);
        this.keyEnabled.set(keys.configured ? keys.enabled : true);
      }
      if (policy) {
        this.policy.set({ ...policy.policy });
        this.termsText.set(policy.termsText);
      }
    } catch (error) {
      this.loadError.set(`Online ödeme servisine ulaşılamadı: ${(error as Error).message}`);
    } finally {
      this.loading.set(false);
    }
  }

  // ---------- Settings ----------

  openSettings(): void {
    this.keyApi.set('');
    this.keySecret.set('');
    this.isSettingsOpen.set(true);
  }

  closeSettings(): void {
    this.isSettingsOpen.set(false);
  }

  patchPolicy<K extends keyof DepositPolicy>(key: K, value: DepositPolicy[K]): void {
    this.policy.update((p) => ({ ...p, [key]: value }));
  }

  async saveKeys(): Promise<void> {
    const apiKey = this.keyApi().trim();
    const secretKey = this.keySecret().trim();
    if (!this.keys()?.configured && (!apiKey || !secretKey)) {
      void Swal.fire({ icon: 'warning', title: 'Anahtarlar gerekli', text: 'iyzico API anahtarı ve gizli anahtarı birlikte girin.' });
      return;
    }
    this.savingKeys.set(true);
    try {
      const saved = await this.api.saveKeys({
        ...(apiKey && secretKey ? { apiKey, secretKey } : {}),
        mode: this.keyMode(),
        enabled: this.keyEnabled(),
      });
      this.keys.set(saved);
      this.keyApi.set('');
      this.keySecret.set('');
      const test = await this.api.testKeys({}).catch((e: Error) => ({ ok: false, message: e.message }));
      this.keys.set(await this.api.keys().catch(() => saved));
      void Swal.fire({
        icon: test.ok ? 'success' : 'warning',
        title: test.ok ? 'iyzico bağlantısı çalışıyor' : 'Anahtarlar kaydedildi, test başarısız',
        text: test.ok
          ? saved.mode === 'live'
            ? 'Canlı modda müşterilerinizden gerçek kart ödemesi alabilirsiniz.'
            : 'Test (sandbox) modundasınız: ödemeler iyzico test kartlarıyla denenir, para çekilmez.'
          : (test.message ?? 'iyzico anahtarları doğrulanamadı.'),
      });
    } catch (error) {
      void Swal.fire({ icon: 'error', title: 'Kaydedilemedi', text: (error as Error).message });
    } finally {
      this.savingKeys.set(false);
    }
  }

  async removeKeys(): Promise<void> {
    const answer = await Swal.fire({
      icon: 'warning',
      title: 'iyzico anahtarları silinsin mi?',
      text: 'Online kapora ve ödeme bağlantıları çalışmayı durdurur.',
      showCancelButton: true,
      confirmButtonText: 'Sil',
      cancelButtonText: 'Vazgeç',
    });
    if (!answer.isConfirmed) return;
    try {
      this.keys.set(await this.api.removeKeys());
      this.policy.update((p) => ({ ...p, enabled: false }));
    } catch (error) {
      void Swal.fire({ icon: 'error', title: 'Silinemedi', text: (error as Error).message });
    }
  }

  async savePolicy(): Promise<void> {
    const branchId = this.branchId();
    if (!branchId) return;
    this.savingPolicy.set(true);
    try {
      const p = this.policy();
      const saved = await this.api.savePolicy(branchId, {
        ...p,
        fixedAmount: Number(p.fixedAmount) || 0,
        percent: Number(p.percent) || 1,
        holdMinutes: Number(p.holdMinutes) || 30,
        freeCancelHours: Number(p.freeCancelHours) || 0,
        lateCancelFeePercent: Number(p.lateCancelFeePercent) || 0,
      });
      this.policy.set({ ...saved.policy });
      this.termsText.set(saved.termsText);
      void Swal.fire({
        icon: 'success',
        title: saved.policy.enabled ? 'Online kapora açık' : 'Kurallar kaydedildi',
        text: saved.policy.enabled
          ? 'Online randevu sayfanızdan alınan randevular kapora ödenince kesinleşir.'
          : 'Online kapora kapalı; randevular kaporasız alınır.',
        timer: 3000,
        showConfirmButton: false,
      });
    } catch (error) {
      void Swal.fire({ icon: 'error', title: 'Kaydedilemedi', text: (error as Error).message });
    } finally {
      this.savingPolicy.set(false);
    }
  }

  // ---------- Create ----------

  openCreateModal(): void {
    if (!this.cardReady()) {
      void Swal.fire({
        icon: 'info',
        title: 'Önce iyzico hesabınızı bağlayın',
        text: 'Ödemeler doğrudan sizin iyzico hesabınıza geçer. "Online ödeme ayarları"ndan anahtarlarınızı girin.',
      }).then(() => this.openSettings());
      return;
    }
    this.newCustomerName.set('');
    this.newCustomerPhone.set('+90 5');
    this.newCustomerEmail.set('');
    this.onPaymentTypeChange('deposit');
    this.newExpiresInHours.set(24);
    this.isCreateModalOpen.set(true);
  }

  closeCreateModal(): void {
    this.isCreateModalOpen.set(false);
  }

  onPaymentTypeChange(type: PaymentLinkType): void {
    this.newPaymentType.set(type);
    switch (type) {
      case 'deposit':
        this.newTitle.set('Randevu Ön Ödemesi / Kaporası');
        this.newAmount.set(this.policy().fixedAmount || 500);
        this.newDescription.set('Randevunuzu garanti altına almak için kapora ödemesi.');
        break;
      case 'package_installment':
        this.newTitle.set('Paket Seans Taksit Ödemesi');
        this.newAmount.set(2500);
        this.newDescription.set('Paket anlaşması taksit ödemesi.');
        break;
      case 'service_checkout':
        this.newTitle.set('Hizmet Ödemesi');
        this.newAmount.set(1250);
        this.newDescription.set('Tamamlanan seansın ödemesi.');
        break;
      case 'wallet_topup':
        this.newTitle.set('Cüzdan Yükleme');
        this.newAmount.set(5000);
        this.newDescription.set('Salonumuzda geçerli cüzdan bakiyesi.');
        break;
      default:
        this.newTitle.set('Online Güvenli Ödeme');
        this.newAmount.set(1000);
        this.newDescription.set('');
        break;
    }
  }

  async savePaymentLink(): Promise<void> {
    if (!this.newCustomerName().trim()) {
      void Swal.fire({ icon: 'warning', title: 'Müşteri adı gerekli', text: 'Bağlantının ait olduğu müşterinin adını girin.' });
      return;
    }
    if (this.newCustomerPhone().replace(/\D/g, '').length < 10) {
      void Swal.fire({ icon: 'warning', title: 'Telefon gerekli', text: 'Geçerli bir cep telefonu numarası girin.' });
      return;
    }
    if (!this.newAmount() || this.newAmount() <= 0) {
      void Swal.fire({ icon: 'warning', title: 'Geçersiz tutar', text: 'Ödeme tutarı 0 TL’den büyük olmalıdır.' });
      return;
    }
    const branchId = this.branchId();
    if (!branchId) {
      void Swal.fire({ icon: 'warning', title: 'Şube bulunamadı', text: 'Önce bir şube tanımlayın.' });
      return;
    }
    this.creating.set(true);
    try {
      const link = await this.api.createLink({
        branchId,
        customerName: this.newCustomerName().trim(),
        customerPhone: this.newCustomerPhone().trim(),
        customerEmail: this.newCustomerEmail().trim() || undefined,
        amount: Number(this.newAmount()),
        paymentType: this.newPaymentType(),
        title: this.newTitle().trim() || 'Online ödeme',
        description: this.newDescription().trim() || undefined,
        expiresInHours: Number(this.newExpiresInHours()) || 24,
      });
      this.paymentLinks.update((prev) => [link, ...prev]);
      this.closeCreateModal();
      void Swal.fire({
        icon: 'success',
        title: 'Ödeme bağlantısı hazır',
        html: `<strong>${link.linkCode}</strong> kodlu bağlantıyı SMS, WhatsApp veya kopyalayarak müşterinize iletebilirsiniz.`,
        timer: 3500,
        showConfirmButton: false,
      });
    } catch (error) {
      void Swal.fire({ icon: 'error', title: 'Oluşturulamadı', text: (error as Error).message });
    } finally {
      this.creating.set(false);
    }
  }

  // ---------- Row actions ----------

  fullUrl(link: PaymentLink): string {
    return `${window.location.origin}${link.shortUrl}`;
  }

  isOpen(link: PaymentLink): boolean {
    return link.status === 'pending' || link.status === 'viewed';
  }

  sendViaWhatsApp(link: PaymentLink): void {
    window.open(buildWhatsAppShareUrl(link.customerPhone, link.customerName, link.title, link.amount, link.shortUrl), '_blank');
  }

  async sendViaSms(link: PaymentLink): Promise<void> {
    try {
      const result = await this.api.sendLinkSms(link.id, window.location.origin);
      void Swal.fire(
        result.ok
          ? { icon: 'success', title: 'SMS gönderildi', text: `${link.customerPhone} numarasına ödeme bağlantısı gönderildi.`, timer: 2500, showConfirmButton: false }
          : { icon: 'warning', title: 'SMS gönderilemedi', text: result.error ?? 'SMS ayarlarınızı kontrol edin.' },
      );
      if (result.ok) {
        this.paymentLinks.update((list) =>
          list.map((l) => (l.id === link.id ? { ...l, lastSentAt: new Date().toISOString() } : l)),
        );
      }
    } catch (error) {
      void Swal.fire({ icon: 'error', title: 'SMS gönderilemedi', text: (error as Error).message });
    }
  }

  copyLink(link: PaymentLink): void {
    const url = this.fullUrl(link);
    void navigator.clipboard.writeText(url).then(() =>
      Swal.fire({ icon: 'success', title: 'Bağlantı kopyalandı', text: url, timer: 2000, showConfirmButton: false }),
    );
  }

  openCustomerCheckoutView(link: PaymentLink): void {
    window.open(link.shortUrl, '_blank', 'noopener');
  }

  async cancelLink(link: PaymentLink): Promise<void> {
    const answer = await Swal.fire({
      icon: 'question',
      title: 'Bağlantı iptal edilsin mi?',
      text: `${link.linkCode} ile artık ödeme alınamaz.`,
      showCancelButton: true,
      confirmButtonText: 'İptal et',
      cancelButtonText: 'Vazgeç',
    });
    if (!answer.isConfirmed) return;
    try {
      await this.api.cancelLink(link.id);
      this.paymentLinks.update((list) => list.map((l) => (l.id === link.id ? { ...l, status: 'cancelled' } : l)));
    } catch (error) {
      void Swal.fire({ icon: 'error', title: 'İptal edilemedi', text: (error as Error).message });
    }
  }
}
