import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, registerLocaleData } from '@angular/common';
import localeTr from '@angular/common/locales/tr';
import { ActivatedRoute } from '@angular/router';
import {
  OnlinePaymentsApi,
  PublicPayLink,
  PublicPaySession,
} from '../../../core/payment-link/online-payments.service';

registerLocaleData(localeTr);

/**
 * Customer payment page `/pay/<code>`: shows what is paid for, then sends the customer to the
 * iyzico 3D Secure page. iyzico returns here with `paymentSession` and `status`; the result is
 * read from the server (never trusted from the URL).
 */
@Component({
  selector: 'app-public-checkout',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './public-checkout.html',
  styleUrl: './public-checkout.css',
})
export class PublicCheckout {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(OnlinePaymentsApi);

  readonly code = this.route.snapshot.paramMap.get('linkId') ?? '';
  readonly link = signal<PublicPayLink | null>(null);
  readonly loading = signal<boolean>(true);
  readonly error = signal<string | null>(null);
  readonly redirecting = signal<boolean>(false);
  readonly checkoutError = signal<string | null>(null);
  readonly session = signal<PublicPaySession | null>(null);
  readonly checkingResult = signal<boolean>(false);

  readonly state = computed<'loading' | 'error' | 'paid' | 'failed' | 'checking' | 'closed' | 'open'>(() => {
    if (this.loading()) return 'loading';
    if (this.error() || !this.link()) return 'error';
    const link = this.link()!;
    const session = this.session();
    if (link.status === 'paid' || session?.status === 'succeeded') return 'paid';
    if (session && session.status === 'pending') return 'checking';
    if (link.status !== 'pending') return 'closed';
    if (session?.status === 'failed') return 'failed';
    return 'open';
  });

  constructor() {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.link.set(await this.api.publicLink(this.code));
      const sessionId = this.route.snapshot.queryParamMap.get('paymentSession');
      if (sessionId) await this.checkResult(sessionId);
    } catch (error) {
      this.error.set((error as Error).message);
    } finally {
      this.loading.set(false);
    }
  }

  /** After iyzico: ask the server (it retrieves the result from iyzico) a few times. */
  async checkResult(sessionId = this.session()?.id): Promise<void> {
    if (!sessionId) return;
    this.checkingResult.set(true);
    try {
      for (let attempt = 0; attempt < 4; attempt++) {
        const result = await this.api.publicSession(this.code, sessionId);
        this.session.set(result);
        if (result.status !== 'pending' && result.status !== 'initializing') break;
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      if (this.session()?.status === 'succeeded') {
        this.link.set(await this.api.publicLink(this.code).catch(() => this.link()));
      }
    } catch (error) {
      this.checkoutError.set((error as Error).message);
    } finally {
      this.checkingResult.set(false);
    }
  }

  async pay(): Promise<void> {
    this.checkoutError.set(null);
    this.redirecting.set(true);
    try {
      const session = await this.api.publicCheckout(this.code);
      if (!session.paymentPageUrl) throw new Error('Ödeme sayfası açılamadı. Lütfen tekrar deneyin.');
      window.location.assign(session.paymentPageUrl);
    } catch (error) {
      this.checkoutError.set((error as Error).message);
      this.redirecting.set(false);
    }
  }

  retry(): void {
    this.session.set(null);
    void this.pay();
  }

  printReceipt(): void {
    window.print();
  }
}
