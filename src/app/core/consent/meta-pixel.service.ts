import { DOCUMENT } from '@angular/common';
import { Service, effect, inject, isDevMode } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CookieConsentService } from './cookie-consent.service';

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: Fbq;
};

type PixelWindow = Window & { fbq?: Fbq; _fbq?: Fbq };

/**
 * Meta (Facebook / Instagram) Pixel for measuring ad campaigns. The pixel id
 * comes from `environment.metaPixelId`; with an empty id nothing is loaded.
 * The script is downloaded only after the visitor allows marketing cookies and
 * consent is revoked again if they withdraw it.
 */
@Service()
export class MetaPixelService {
  private readonly consent = inject(CookieConsentService);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private started = false;

  constructor() {
    effect(() => {
      if (this.consent.marketingAllowed()) {
        this.enable();
      } else if (this.consent.decided()) {
        this.disable();
      }
    });
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.call('track', 'PageView'));
  }

  /** Standard event such as `CompleteRegistration` or `Lead`. */
  track(event: string, params?: Record<string, string | number>): void {
    this.call('track', event, ...(params ? [params] : []));
  }

  /** Custom event name. */
  trackCustom(event: string, params?: Record<string, string | number>): void {
    this.call('trackCustom', event, ...(params ? [params] : []));
  }

  private get pixelId(): string {
    return (environment as { metaPixelId?: string }).metaPixelId?.trim() ?? '';
  }

  private get window(): PixelWindow | null {
    return this.document.defaultView as PixelWindow | null;
  }

  private call(...args: unknown[]): void {
    if (!this.started || !this.consent.marketingAllowed()) return;
    try {
      this.window?.fbq?.(...args);
    } catch {
      // Blocked by an ad blocker.
    }
  }

  private enable(): void {
    const win = this.window;
    if (isDevMode() || !this.pixelId || !win) return;
    if (this.started) {
      win.fbq?.('consent', 'grant');
      return;
    }
    // Official Meta Pixel bootstrap, written out so it runs only after consent.
    if (!win.fbq) {
      const fbq = function (...args: unknown[]) {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
        else fbq.queue.push(args);
      } as Fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      fbq.queue = [];
      win.fbq = fbq;
      win._fbq ??= fbq;
      const script = this.document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      this.document.head.appendChild(script);
    }
    win.fbq!('consent', 'grant');
    win.fbq!('init', this.pixelId);
    win.fbq!('track', 'PageView');
    this.started = true;
  }

  private disable(): void {
    try {
      this.window?.fbq?.('consent', 'revoke');
    } catch {
      // Ignore.
    }
    this.deleteCookies();
  }

  private deleteCookies(): void {
    try {
      const host = this.document.location?.hostname ?? '';
      const parts = host.split('.');
      const domains = ['', host, parts.length > 1 ? `.${parts.slice(-2).join('.')}` : ''];
      for (const cookie of this.document.cookie ? this.document.cookie.split(';') : []) {
        const name = cookie.split('=')[0]?.trim();
        if (name !== '_fbp' && name !== '_fbc') continue;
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
