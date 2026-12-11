import { Service, inject } from '@angular/core';
import { AnalyticsService } from './analytics.service';
import { MetaPixelService } from './meta-pixel.service';

export type CtaTarget = 'register' | 'login';

/**
 * Conversion events for ads and reports, sent to Google Analytics 4 and the
 * Meta Pixel. Each tool only receives events the visitor has consented to.
 *
 * GA4 events: `cta_click` (cta, location), `sign_up` and `login` (method).
 * Mark `sign_up` as a key event in GA4 and import it into Google Ads.
 * Meta events: `Lead` (register button), `CtaClick` (custom), `CompleteRegistration`.
 */
@Service()
export class ConversionTrackingService {
  private readonly analytics = inject(AnalyticsService);
  private readonly pixel = inject(MetaPixelService);

  /** A "Üye Ol" or "Giriş Yap" button on the promo page. */
  ctaClick(cta: CtaTarget, location: string): void {
    void this.analytics.logEvent('cta_click', { cta, location });
    this.pixel.trackCustom('CtaClick', { cta, location });
    if (cta === 'register') this.pixel.track('Lead', { content_name: location });
  }

  /** A business account was created. */
  signUp(): void {
    void this.analytics.logEvent('sign_up', { method: 'email' });
    this.pixel.track('CompleteRegistration', { status: 'trial' });
  }

  /** A visitor started a live chat from the promo pages; `withContact` when they left an e-mail or phone. */
  chatStarted(withContact: boolean): void {
    void this.analytics.logEvent('chat_started', { with_contact: withContact ? 'yes' : 'no' });
    this.pixel.track('Contact', { content_name: 'live_chat' });
    if (withContact) void this.analytics.logEvent('generate_lead', { method: 'live_chat' });
  }

  login(): void {
    void this.analytics.logEvent('login', { method: 'email' });
  }
}
