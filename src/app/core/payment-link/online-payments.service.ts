import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiSuccess } from '../beauty.model';
import { PaymentLink, PaymentLinkType } from './payment-link.model';

export interface IyzicoKeysView {
  provider: 'iyzico';
  configured: boolean;
  enabled: boolean;
  mode: 'sandbox' | 'live';
  apiKeyHint: string | null;
  secretKeyHint: string | null;
  lastTest: { ok: boolean; message: string | null; at: string } | null;
  updatedAt: string | null;
}

export interface DepositPolicy {
  enabled: boolean;
  mode: 'fixed' | 'percent';
  fixedAmount: number;
  percent: number;
  holdMinutes: number;
  freeCancelHours: number;
  lateCancelFeePercent: number;
  note: string;
}

export interface DepositPolicyView {
  branchId: string;
  policy: DepositPolicy;
  cardPaymentsReady: boolean;
  termsText: string;
}

export interface CreatePaymentLinkRequest {
  branchId: string;
  customerId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  amount: number;
  paymentType: PaymentLinkType;
  title: string;
  description?: string;
  expiresInHours: number;
  appointmentId?: string;
}

/** What the customer sees on /pay/<code>. */
export interface PublicPayLink {
  code: string;
  title: string;
  description: string;
  amount: number;
  paymentType: PaymentLinkType;
  status: 'pending' | 'paid' | 'expired' | 'cancelled';
  expiresAt: string;
  paidAt: string | null;
  transactionId: string | null;
  customerName: string;
  businessName: string;
  logoUrl: string | null;
  branchName: string;
  branchPhone: string;
  appointment: { serviceName: string; staffName: string; startAt: string; status: string } | null;
  cancellationTerms: string | null;
  cardPaymentsReady: boolean;
}

export interface PublicPaySession {
  id: string;
  status: 'initializing' | 'pending' | 'succeeded' | 'failed' | 'abandoned';
  amountKurus: number;
  mode: 'sandbox' | 'live' | null;
  paymentPageUrl?: string | null;
}

/** Real card payments on the salon's own iyzico account: keys, deposit policy, payment links. */
@Service()
export class OnlinePaymentsApi {
  private readonly http = inject(HttpClient);
  private readonly root = `${environment.apiBaseUrl.replace(/\/$/, '')}/beauty`;

  keys() {
    return this.call<IyzicoKeysView>(this.http.get<ApiSuccess<IyzicoKeysView>>(`${this.root}/online-payments/keys`));
  }

  saveKeys(body: { apiKey?: string; secretKey?: string; mode?: 'sandbox' | 'live'; enabled?: boolean }) {
    return this.call<IyzicoKeysView>(this.http.put<ApiSuccess<IyzicoKeysView>>(`${this.root}/online-payments/keys`, body));
  }

  testKeys(body: { apiKey?: string; secretKey?: string; mode?: 'sandbox' | 'live' }) {
    return this.call<{ ok: boolean; message: string | null; mode: string }>(
      this.http.post<ApiSuccess<{ ok: boolean; message: string | null; mode: string }>>(`${this.root}/online-payments/keys/test`, body),
    );
  }

  removeKeys() {
    return this.call<IyzicoKeysView>(this.http.delete<ApiSuccess<IyzicoKeysView>>(`${this.root}/online-payments/keys`));
  }

  policy(branchId: string) {
    return this.call<DepositPolicyView>(
      this.http.get<ApiSuccess<DepositPolicyView>>(`${this.root}/online-payments/policy`, {
        params: new HttpParams().set('branchId', branchId),
      }),
    );
  }

  savePolicy(branchId: string, policy: DepositPolicy) {
    return this.call<DepositPolicyView>(
      this.http.put<ApiSuccess<DepositPolicyView>>(`${this.root}/online-payments/policy`, { branchId, ...policy }),
    );
  }

  links(branchId?: string) {
    let params = new HttpParams();
    if (branchId) params = params.set('branchId', branchId);
    return this.call<PaymentLink[]>(this.http.get<ApiSuccess<PaymentLink[]>>(`${this.root}/online-payments/links`, { params }));
  }

  createLink(body: CreatePaymentLinkRequest) {
    return this.call<PaymentLink>(this.http.post<ApiSuccess<PaymentLink>>(`${this.root}/online-payments/links`, body));
  }

  cancelLink(id: string) {
    return this.call<PaymentLink>(this.http.post<ApiSuccess<PaymentLink>>(`${this.root}/online-payments/links/${encodeURIComponent(id)}/cancel`, {}));
  }

  sendLinkSms(id: string, origin: string) {
    return this.call<{ ok: boolean; error: string | null }>(
      this.http.post<ApiSuccess<{ ok: boolean; error: string | null }>>(
        `${this.root}/online-payments/links/${encodeURIComponent(id)}/send-sms`,
        { origin },
      ),
    );
  }

  settleDeposit(appointmentId: string, depositStatus: 'refunded' | 'applied') {
    return this.call<unknown>(
      this.http.post<ApiSuccess<unknown>>(`${this.root}/online-payments/appointments/${encodeURIComponent(appointmentId)}/deposit`, {
        depositStatus,
      }),
    );
  }

  // ---------- Public /pay/<code> ----------

  publicLink(code: string) {
    return this.call<PublicPayLink>(this.http.get<ApiSuccess<PublicPayLink>>(`${this.root}/public/pay/${encodeURIComponent(code)}`));
  }

  publicCheckout(code: string) {
    return this.call<PublicPaySession>(
      this.http.post<ApiSuccess<PublicPaySession>>(`${this.root}/public/pay/${encodeURIComponent(code)}/checkout`, {}),
    );
  }

  publicSession(code: string, sessionId: string) {
    return this.call<PublicPaySession>(
      this.http.get<ApiSuccess<PublicPaySession>>(
        `${this.root}/public/pay/${encodeURIComponent(code)}/sessions/${encodeURIComponent(sessionId)}`,
      ),
    );
  }

  private async call<T>(request: Observable<ApiSuccess<T>>): Promise<T> {
    try {
      return (await firstValueFrom(request)).data;
    } catch (error) {
      throw new Error(paymentErrorMessage(error));
    }
  }
}

export function paymentErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    const body = error.error as { error?: { message?: string }; message?: string } | null;
    const message = body?.error?.message ?? body?.message;
    if (message) return message;
    if (error.status === 0) return 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.';
    if (error.status === 404) return 'Ödeme bağlantısı bulunamadı.';
    if (error.status === 429) return 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.';
  }
  return error instanceof Error ? error.message : 'İşlem tamamlanamadı.';
}
