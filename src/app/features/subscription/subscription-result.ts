import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SubscriptionService } from '../../core/subscription/subscription.service';

type ResultState = 'checking' | 'succeeded' | 'pending' | 'failed';

/** Sonucun gelmesi için bekleme: PayTR bildirimi tarayıcı dönüşünden birkaç saniye sonra gelebilir. */
const POLL_INTERVAL_MS = 2500;
const POLL_ATTEMPTS = 12;

/**
 * PayTR ödeme sayfasından dönüş. MainApi ödemeyi PayTR bildirimiyle doğrular; bu sayfa yalnızca
 * oturumun durumunu okur, kendisi hiçbir şeyi açmaz.
 */
@Component({
  selector: 'app-subscription-result',
  imports: [RouterLink],
  template: `
    <div class="max-w-xl mx-auto py-12 px-4">
      <div class="rounded-3xl bg-white dark:bg-[#0e1628] border border-slate-200 dark:border-slate-800 shadow-xl p-8 text-center space-y-5">
        @switch (state()) {
          @case ('succeeded') {
            <div class="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
              <span class="material-symbols-outlined text-5xl">check_circle</span>
            </div>
            <h1 class="text-2xl font-black text-slate-900 dark:text-white">Ödemeniz alındı</h1>
            <p class="text-sm text-slate-500 dark:text-slate-300">Aboneliğiniz etkinleştirildi. Tüm menüler kullanıma açıldı.</p>
            <button type="button" (click)="goDashboard()" class="py-3 px-8 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black text-sm border-0 cursor-pointer">
              Yönetim Paneline Git
            </button>
          }
          @case ('failed') {
            <div class="w-20 h-20 rounded-full bg-rose-500/20 text-rose-500 flex items-center justify-center mx-auto">
              <span class="material-symbols-outlined text-5xl">error</span>
            </div>
            <h1 class="text-2xl font-black text-slate-900 dark:text-white">Ödeme tamamlanamadı</h1>
            <p class="text-sm text-slate-500 dark:text-slate-300">Kartınızdan çekim yapılmadı. Bilgilerinizi kontrol edip tekrar deneyebilirsiniz.</p>
            <a routerLink="/subscription" class="inline-block py-3 px-8 rounded-2xl bg-indigo-600 text-white font-black text-sm no-underline">Tekrar Dene</a>
          }
          @case ('pending') {
            <div class="w-20 h-20 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center mx-auto">
              <span class="material-symbols-outlined text-5xl">hourglass_top</span>
            </div>
            <h1 class="text-2xl font-black text-slate-900 dark:text-white">Ödeme onayı bekleniyor</h1>
            <p class="text-sm text-slate-500 dark:text-slate-300">
              Ödeme sağlayıcısından onay henüz gelmedi. Birkaç dakika içinde aboneliğiniz otomatik açılır; bu sayfayı yenileyerek kontrol edebilirsiniz.
            </p>
            <a routerLink="/subscription" class="inline-block py-3 px-8 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm no-underline">Abonelik Sayfası</a>
          }
          @default {
            <div class="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto"></div>
            <h1 class="text-xl font-black text-slate-900 dark:text-white">Ödemeniz kontrol ediliyor…</h1>
            <p class="text-sm text-slate-500 dark:text-slate-300">Lütfen bu sayfayı kapatmayın.</p>
          }
        }
      </div>
    </div>
  `,
})
export class SubscriptionResult implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly subService = inject(SubscriptionService);
  protected readonly state = signal<ResultState>('checking');
  private timer: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    const id = params.get('paymentSession');
    if (!id) {
      this.state.set(params.get('status') === 'failed' ? 'failed' : 'pending');
      return;
    }
    void this.check(id, 0);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.timer) clearTimeout(this.timer);
  }

  private async check(id: string, attempt: number): Promise<void> {
    const session = await this.subService.paymentSession(id);
    if (this.destroyed) return;
    if (session?.status === 'succeeded') {
      this.state.set('succeeded');
      return;
    }
    if (session?.status === 'failed') {
      this.state.set('failed');
      return;
    }
    if (attempt + 1 >= POLL_ATTEMPTS) {
      this.state.set('pending');
      return;
    }
    this.timer = setTimeout(() => void this.check(id, attempt + 1), POLL_INTERVAL_MS);
  }

  protected async goDashboard(): Promise<void> {
    await this.router.navigateByUrl('/dashboard');
  }
}
