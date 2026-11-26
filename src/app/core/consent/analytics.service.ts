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
 * (`environment.gaMeasurementId`). The tag is downloaded and started only
 * after the visitor accepts analytics cookies, and is switched off again if
 * they withdraw consent. Page views on route changes are tracked by GA4
 * enhanced measurement ("page changes based on browser history events").
 */
@Service()
export class AnalyticsService {
  private readonly consent = inject(CookieConsentService);
  private readonly document = inject(DOCUMENT);
  private started = false;

  constructor() {
    effect(() => {
      const allowed = this.consent.analyticsAllowed();
      if (allowed) {
        this.enable();
      } else if (this.consent.decided()) {
        this.disable();
      }
    });
  }

  /**
   * Sends a GA4 event (for example `sign_up`). Dropped silently when the visitor
   * has not allowed analytics, in dev mode, or when the tag is blocked.
   */
  async logEvent(name: string, params: Record<string, string | number> = {}): Promise<void> {
    if (!this.consent.analyticsAllowed()) return;
    this.enable();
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

  private enable(): void {
    const win = this.window;
    const id = this.measurementId;
    if (isDevMode() || !id || !win) return;
    win[`ga-disable-${id}`] = false;
    if (this.started) {
      win.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    win.dataLayer = win.dataLayer || [];
    win.gtag = function gtag() {
      // gtag.js expects the arguments object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
    win.gtag('consent', 'default', {
      analytics_storage: 'granted',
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

  private disable(): void {
    const win = this.window;
    const id = this.measurementId;
    if (win && id) {
      win[`ga-disable-${id}`] = true;
      try {
        win.gtag?.('consent', 'update', { analytics_storage: 'denied' });
      } catch {
        // Ignore.
      }
    }
    this.deleteGaCookies();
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
