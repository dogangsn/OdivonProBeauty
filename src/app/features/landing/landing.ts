import { DOCUMENT } from '@angular/common';
import { Component, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import {
  ConversionTrackingService,
  CtaTarget,
} from '../../core/consent/conversion-tracking.service';
import { I18nStore } from '../../core/i18n/i18n.store';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, SupportedLang } from '../../core/i18n/i18n.types';
import { SITE_URL } from '../../core/seo/site';
import { LanguageSelector } from '../../shared/language-selector/language-selector';
import { LANDING_CONTENT, LandingContent } from './landing-content';
import { LiveChatWidget } from '../../shared/components/live-chat/live-chat';

export interface LandingShot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const shot = (name: string, alt: string): LandingShot => ({
  src: `landing/${name}.webp`,
  alt,
  width: 1600,
  height: 1000,
});

const SHOWCASES = [
  { id: 'takvim', image: 'appointments', icon: 'calendar_month' },
  { id: 'online-randevu', image: 'public-booking', icon: 'share' },
  { id: 'ai-asistan', image: 'ai-assistant', icon: 'smart_toy' },
  { id: 'musteri', image: 'customers', icon: 'group' },
  { id: 'raporlar', image: 'reports', icon: 'insights' },
] as const;

const HIGHLIGHT_ICONS = ['event_available', 'smart_toy', 'storefront', 'verified_user'] as const;
const AUDIENCE_ICONS = [
  'spa',
  'flare',
  'face_retouching_natural',
  'back_hand',
  'self_care',
  'visibility',
] as const;
const FEATURE_ICONS = [
  'card_membership',
  'badge',
  'point_of_sale',
  'inventory_2',
  'campaign',
  'health_and_safety',
  'hourglass_top',
  'palette',
  'admin_panel_settings',
  'storefront',
  'devices',
  'person_pin',
] as const;
const STEP_ICONS = ['person_add', 'auto_fix_high', 'rocket_launch'] as const;

const LANG_PARAM = 'lang';

/**
 * Public promotional page shown at "/" to visitors who are not signed in.
 * Signed-in users are sent to the panel by the route guard. No prices here on purpose.
 */
@Component({
  imports: [RouterLink, LanguageSelector, LiveChatWidget],
  selector: 'app-landing',
  host: { '(document:keydown.escape)': 'closePreview()' },
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly conversions = inject(ConversionTrackingService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  protected readonly i18n = inject(I18nStore);
  private readonly faqScript: HTMLScriptElement;
  private readonly hreflangLinks: HTMLLinkElement[] = [];

  protected readonly menuOpen = signal(false);
  protected readonly preview = signal<LandingShot | null>(null);
  protected readonly openFaq = signal<number | null>(0);
  protected readonly year = new Date().getFullYear();

  /** All texts of the page in the active language. */
  protected readonly c = computed(() => LANDING_CONTENT[this.i18n.currentLang()]);

  protected readonly heroShot = computed(() => shot('dashboard', this.c().hero.heroAlt));
  protected readonly mobileShot = computed<LandingShot>(() => ({
    src: 'landing/mobile-booking.webp',
    alt: this.c().hero.mobileAlt,
    width: 780,
    height: 1328,
  }));

  protected readonly highlights = computed(() =>
    this.c().highlights.map((item, i) => ({ ...item, icon: HIGHLIGHT_ICONS[i] })),
  );
  protected readonly audiences = computed(() =>
    this.c().audiences.map((label, i) => ({ label, icon: AUDIENCE_ICONS[i] })),
  );
  protected readonly showcases = computed(() =>
    this.c().showcases.map((item, i) => ({
      ...item,
      id: SHOWCASES[i].id,
      icon: SHOWCASES[i].icon,
      shot: shot(SHOWCASES[i].image, item.alt),
    })),
  );
  protected readonly features = computed(() =>
    this.c().features.items.map((item, i) => ({ ...item, icon: FEATURE_ICONS[i] })),
  );
  protected readonly steps = computed(() =>
    this.c().steps.items.map((item, i) => ({ ...item, icon: STEP_ICONS[i] })),
  );

  constructor() {
    this.applyLangParam();

    this.faqScript = this.document.createElement('script');
    this.faqScript.type = 'application/ld+json';
    this.faqScript.id = 'landing-faq-jsonld';
    this.document.getElementById('landing-faq-jsonld')?.remove();
    this.document.head.appendChild(this.faqScript);
    this.addHreflangLinks();

    // Keep SEO tags, the FAQ structured data and the shareable URL in the active language.
    effect(() => {
      const lang = this.i18n.currentLang();
      const content = this.c();
      this.applySeo(lang, content);
      this.syncUrl(lang);
    });
  }

  ngOnDestroy(): void {
    this.faqScript.remove();
    for (const link of this.hreflangLinks) link.remove();
    this.meta.updateTag({ property: 'og:locale', content: LANDING_CONTENT.tr.meta.ogLocale });
  }

  /** `/?lang=en` opens the page in that language (used by ads and hreflang links). */
  private applyLangParam(): void {
    const search = this.document.defaultView?.location.search ?? '';
    const requested = new URLSearchParams(search).get(LANG_PARAM);
    if (requested && SUPPORTED_LANGUAGES.some((lang) => lang.code === requested)) {
      this.i18n.setLanguage(requested as SupportedLang);
    }
  }

  private pageUrl(lang: SupportedLang): string {
    return lang === DEFAULT_LANGUAGE ? `${SITE_URL}/` : `${SITE_URL}/?${LANG_PARAM}=${lang}`;
  }

  private applySeo(lang: SupportedLang, content: LandingContent): void {
    const { title, description, ogLocale, faqName } = content.meta;
    const url = this.pageUrl(lang);
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: ogLocale });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.document.head
      .querySelector<HTMLLinkElement>('link[rel="canonical"]')
      ?.setAttribute('href', url);

    this.faqScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      name: faqName,
      inLanguage: lang,
      mainEntity: content.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  private addHreflangLinks(): void {
    this.document.head
      .querySelectorAll('link[rel="alternate"][data-landing-hreflang]')
      .forEach((link) => link.remove());
    const entries: [string, string][] = [
      ...SUPPORTED_LANGUAGES.map((lang): [string, string] => [lang.code, this.pageUrl(lang.code)]),
      ['x-default', this.pageUrl(DEFAULT_LANGUAGE)],
    ];
    for (const [hreflang, href] of entries) {
      const link = this.document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      link.href = href;
      link.setAttribute('data-landing-hreflang', '');
      this.document.head.appendChild(link);
      this.hreflangLinks.push(link);
    }
  }

  /** Keeps `?lang=` in the address bar so the page can be shared in the chosen language. */
  private syncUrl(lang: SupportedLang): void {
    const win = this.document.defaultView;
    if (!win) return;
    const url = new URL(win.location.href);
    if (lang === DEFAULT_LANGUAGE) {
      url.searchParams.delete(LANG_PARAM);
    } else {
      url.searchParams.set(LANG_PARAM, lang);
    }
    if (url.href !== win.location.href) {
      win.history.replaceState(win.history.state, '', url.href);
    }
  }

  protected track(cta: CtaTarget, location: string): void {
    this.conversions.ctaClick(cta, location);
  }

  protected toggleFaq(index: number): void {
    this.openFaq.update((current) => (current === index ? null : index));
  }

  protected scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    this.menuOpen.set(false);
    this.document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected openPreview(item: LandingShot): void {
    this.preview.set(item);
  }

  protected closePreview(): void {
    this.preview.set(null);
  }
}
