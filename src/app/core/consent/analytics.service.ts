import { DOCUMENT } from '@angular/common';
import { Service, effect, inject, isDevMode } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CookieConsentService } from './cookie-consent.service';

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Record<string, unknown>;

/**
 * Google Analytics 4 through gtag.js for the "Odivon Beauty" web stream
 * (`environment.gaMeasurementId`). The tag loads on every visit with storage
 * denied by default (Consent Mode v2, same setup as OdivonSchool): without
 * consent GA sets no cookies and only receives cookieless pings. Accepting
 * analytics cookies switches `analytics_storage` to granted; withdrawing
 * switches it back and deletes the GA cookies. Page views on route changes are
 * tracked by GA4 enhanced measurement ("page changes based on browser history events").
 */
@Service()
export class AnalyticsService {
  private readonly consent = inject(CookieConsentService);
  private readonly document = inject(DOCUMENT);
  private started = false;

  constructor() {
    this.start();
    effect(() => {
      const allowed = this.consent.analyticsAllowed();
      if (allowed) {
        this.setStorage('granted');
      } else if (this.consent.decided()) {
        this.setStorage('denied');
        this.deleteGaCookies();
      }
    });
  }

  /**
   * Sends a GA4 event (for example `sign_up`). Cookieless until the visitor
   * allows analytics; dropped in dev mode or when the tag is blocked.
   */
  async logEvent(name: string, params: Record<string, string | number> = {}): Promise<void> {
    if (!this.started) return;
    try {
      this.window?.gtag?.('event', name, params);
    } catch {
      // Blocked or offline.
    }
  }

  private get measurementId(): string {
    return (environment as { gaMeasurementId?: string }).gaMeasurementId?.trim() ?? '';
  }

  private get window(): GtagWindow | null {
    return this.document.defaultView as GtagWindow | null;
  }

  private start(): void {
    const win = this.window;
    const id = this.measurementId;
    if (isDevMode() || !id || !win || this.started) return;
    win.dataLayer = win.dataLayer || [];
    win.gtag = function gtag() {
      // gtag.js expects the arguments object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
    win.gtag('consent', 'default', {
      analytics_storage: this.consent.analyticsAllowed() ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    win.gtag('js', new Date());
    win.gtag('config', id, { anonymize_ip: true, cookie_flags: 'SameSite=Lax;Secure' });
    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    this.document.head.appendChild(script);
    this.started = true;
  }

  private setStorage(state: 'granted' | 'denied'): void {
    if (!this.started) return;
    try {
      this.window?.gtag?.('consent', 'update', { analytics_storage: state });
    } catch {
      // Ignore.
    }
  }

  private deleteGaCookies(): void {
    try {
      const host = this.document.location?.hostname ?? '';
      const parts = host.split('.');
      const domains = ['', host, parts.length > 1 ? `.${parts.slice(-2).join('.')}` : ''];
      for (const cookie of this.document.cookie ? this.document.cookie.split(';') : []) {
        const name = cookie.split('=')[0]?.trim();
        if (!name || !(name === '_ga' || name.startsWith('_ga_') || name === '_gid')) continue;
        for (const domain of domains) {
          const domainAttr = domain ? `; domain=${domain}` : '';
          this.document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
        }
      }
    } catch {
      // Cookies blocked.
    }
  }
}
