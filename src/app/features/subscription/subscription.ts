import { CurrencyPipe, DatePipe, registerLocaleData } from '@angular/common';
import localeTr from '@angular/common/locales/tr';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SubscriptionCycle,
  SubscriptionPlan,
  SubscriptionPlanId,
} from '../../core/subscription/subscription.model';
import { SubscriptionService } from '../../core/subscription/subscription.service';
import { Auth } from '../../core/auth';
import { environment } from '../../../environments/environment';

registerLocaleData(localeTr);

@Component({
  imports: [CurrencyPipe, DatePipe, FormsModule],
  selector: 'app-subscription',
  styleUrl: './subscription.css',
  templateUrl: './subscription.html',
})
export class Subscription {
  protected readonly subService = inject(SubscriptionService);
  private readonly auth = inject(Auth);
  protected readonly showSimulator = Boolean(environment.showBillingSimulator);
  protected readonly paymentError = signal('');

  // Billing cycle selection: monthly vs yearly
  protected readonly selectedCycle = signal<SubscriptionCycle>('monthly');

  // Checkout modal state
  protected readonly checkoutModalOpen = signal(false);
  protected readonly selectedPlanForCheckout = signal<SubscriptionPlan | null>(null);
  protected readonly paymentProcessing = signal(false);

  // Fatura / iletişim bilgileri. Kart bilgisi burada alınmaz: PayTR'nin güvenli sayfasında girilir.
  protected readonly buyerName = signal('');
  protected readonly buyerSurname = signal('');
  protected readonly identityNumber = signal('');
  protected readonly buyerEmail = signal(this.auth.currentUser()?.email ?? '');
  protected readonly buyerPhone = signal('');
  protected readonly buyerAddress = signal('');
  protected readonly buyerCity = signal('');

  /** Formda eksik/yanlış alan varsa ilk hatanın metni, yoksa boş. */
  protected readonly buyerFormError = computed(() => {
    if (!this.buyerName().trim() || !this.buyerSurname().trim()) return 'Ad ve soyad girin.';
    if (!/^\d{11}$/.test(this.identityNumber().trim())) return 'T.C. kimlik numarası 11 haneli olmalıdır.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.buyerEmail().trim())) return 'Geçerli bir e-posta adresi girin.';
    if (this.buyerPhone().replace(/\D/g, '').length < 10) return 'Geçerli bir cep telefonu girin.';
    if (!this.buyerAddress().trim() || !this.buyerCity().trim()) return 'Fatura adresi ve şehir girin.';
    return '';
  });

  // Calculate pricing breakdown for current checkout
  protected readonly checkoutSummary = computed(() => {
    const plan = this.selectedPlanForCheckout();
    const cycle = this.selectedCycle();
    if (!plan) return { subtotal: 0, tax: 0, total: 0, savings: 0 };

    const total = cycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
    const subtotal = total / 1.2;
    const tax = total - subtotal;
    const savings = cycle === 'yearly' ? plan.monthlyPrice * 12 - plan.yearlyPrice : 0;

    return { subtotal, tax, total, savings };
  });

  protected setCycle(cycle: SubscriptionCycle): void {
    this.selectedCycle.set(cycle);
  }

  protected openCheckout(plan: SubscriptionPlan): void {
    this.selectedPlanForCheckout.set(plan);
    this.paymentError.set('');
    this.checkoutModalOpen.set(true);
  }

  protected closeCheckout(): void {
    if (this.paymentProcessing()) return;
    this.checkoutModalOpen.set(false);
  }

  /**
   * MainApi'de sipariş + PayTR ödeme oturumu açar ve tarayıcıyı PayTR'nin güvenli ödeme sayfasına
   * yönlendirir. Ödeme sonucu PayTR bildirimiyle MainApi'ye gelir; tarayıcı /subscription-result'a döner.
   */
  protected async startPayment(): Promise<void> {
    const plan = this.selectedPlanForCheckout();
    if (!plan || this.paymentProcessing()) return;
    const formError = this.buyerFormError();
    if (formError) {
      this.paymentError.set(formError);
      return;
    }
    this.paymentError.set('');
    this.paymentProcessing.set(true);
    const digits = this.buyerPhone().replace(/\D/g, '').slice(-10);
    const result = await this.subService.startCheckout(plan.id, this.selectedCycle(), {
      name: this.buyerName().trim(),
      surname: this.buyerSurname().trim(),
      identityNumber: this.identityNumber().trim(),
      email: this.buyerEmail().trim(),
      gsmNumber: `+90${digits}`,
      address: this.buyerAddress().trim(),
      city: this.buyerCity().trim(),
    });
    if (!result.success) {
      this.paymentProcessing.set(false);
      this.paymentError.set(result.message);
      return;
    }
    // Spinner açık kalır: sayfa PayTR'ye geçiyor.
    this.redirect(result.paymentPageUrl);
  }

  /** Testlerde değiştirilebilsin diye ayrı. */
  protected redirect(url: string): void {
    window.location.assign(url);
  }

  // Simulator tools
  protected async triggerSimulateExpire(): Promise<void> {
    await this.subService.expireTrialSimulate();
  }

  protected async triggerSimulateReset(): Promise<void> {
    await this.subService.resetTrialSimulate();
  }

  protected async triggerQuickActivatePro(): Promise<void> {
    await this.subService.subscribe('pro', 'yearly', 'Demo Güzellik Merkezi');
  }
}
