import { DOCUMENT, DatePipe } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConversionTrackingService } from '../../../core/consent/conversion-tracking.service';
import { CookieConsentService } from '../../../core/consent/cookie-consent.service';
import { I18nStore } from '../../../core/i18n/i18n.store';
import {
  LiveChatConfig,
  LiveChatError,
  LiveChatMessage,
  LiveChatService,
} from '../../../core/live-chat/live-chat.service';
import { liveChatTexts } from './live-chat-texts';

const STORAGE_KEY = 'odivon:live_chat';
const POLL_OPEN_MS = 8_000;
const POLL_CLOSED_MS = 60_000;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

interface StoredChat {
  id: string;
  key: string;
}

interface TurnstileApi {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
}

/**
 * "Bize yazın" bubble, bottom right of the public pages. Messages go to the Odivon team's live chat
 * inbox (admin.odivon.com) and replies show up here. The chat is kept in this browser by its
 * visitor key (essential storage for a service the visitor started, so no cookie consent needed).
 */
@Component({
  selector: 'app-live-chat',
  imports: [DatePipe, RouterLink],
  templateUrl: './live-chat.html',
  styleUrl: './live-chat.css',
  host: {
    '[class.is-hidden]': 'hidden()',
    '(document:keydown.escape)': 'close()',
    '(document:visibilitychange)': 'schedulePoll(0)',
  },
})
export class LiveChatWidget {
  private readonly api = inject(LiveChatService);
  private readonly consent = inject(CookieConsentService);
  private readonly conversions = inject(ConversionTrackingService);
  private readonly i18n = inject(I18nStore);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly messageList = viewChild<ElementRef<HTMLElement>>('messageList');
  private readonly firstField = viewChild<ElementRef<HTMLElement>>('firstField');
  private readonly launcher = viewChild<ElementRef<HTMLButtonElement>>('launcherButton');
  private readonly captchaBox = viewChild<ElementRef<HTMLElement>>('captchaBox');

  protected readonly t = computed(() => liveChatTexts(this.i18n.currentLang()));
  protected readonly open = signal(false);
  protected readonly config = signal<LiveChatConfig | null>(null);
  protected readonly chat = signal<StoredChat | null>(null);
  protected readonly messages = signal<LiveChatMessage[]>([]);
  protected readonly closed = signal(false);
  protected readonly unread = signal(0);
  protected readonly sending = signal(false);
  protected readonly error = signal('');

  protected readonly name = signal('');
  protected readonly contact = signal('');
  protected readonly text = signal('');
  protected readonly website = signal('');

  /**
   * Shown once the API answers (so the bubble never appears where the chat backend is not live)
   * and after the cookie choice, so the two never overlap.
   */
  protected readonly hidden = computed(() => this.consent.visible() || !this.config());
  protected readonly online = computed(() => this.config()?.online ?? true);
  protected readonly maxLength = computed(() => this.config()?.maxLength ?? 1000);
  protected readonly replyText = computed(() =>
    this.t().replyIn.replace('{n}', String(this.config()?.replyMinutes ?? 15)),
  );
  protected readonly launcherLabel = computed(() => {
    if (this.open()) return this.t().close;
    const unread = this.unread();
    return unread ? `${this.t().launcher}, ${this.t().unread.replace('{n}', String(unread))}` : this.t().launcher;
  });

  private formOpenedAt = 0;
  private pollTimer: ReturnType<typeof setTimeout> | null = null;
  private lastSeenAt = '';
  private captchaToken = '';
  private captchaWidget: string | null = null;
  private configLoad: Promise<void> | null = null;

  constructor() {
    afterNextRender(() => {
      void this.loadConfig();
      const stored = this.readStored();
      if (stored) {
        this.chat.set(stored);
        this.schedulePoll(1500);
      }
      const params = new URLSearchParams(this.document.defaultView?.location.search ?? '');
      if (params.get('chat') === '1') this.toggle(true);
    });
    this.destroyRef.onDestroy(() => {
      if (this.pollTimer) clearTimeout(this.pollTimer);
      this.removeCaptcha();
    });
  }

  protected toggle(force?: boolean): void {
    const next = force ?? !this.open();
    this.open.set(next);
    if (!next) {
      this.launcher()?.nativeElement.focus();
      this.schedulePoll(POLL_CLOSED_MS);
      return;
    }
    this.unread.set(0);
    this.error.set('');
    void this.loadConfig().then(() => this.prepareCaptcha());
    if (!this.chat()) this.formOpenedAt = Date.now();
    this.schedulePoll(0);
    setTimeout(() => {
      this.firstField()?.nativeElement.focus();
      this.scrollToEnd();
    });
  }

  protected close(): void {
    if (this.open()) this.toggle(false);
  }

  protected useChip(value: string): void {
    this.text.set(value);
    this.firstField()?.nativeElement.focus();
  }

  protected onInput(target: 'name' | 'contact' | 'text' | 'website', event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this[target].set(value);
  }

  protected onComposerKey(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      void this.submit();
    }
  }

  protected async submit(): Promise<void> {
    const text = this.text().trim();
    if (!text || this.sending()) return;
    this.error.set('');
    const contact = this.contact().trim();
    if (!this.chat() && contact && !EMAIL_RE.test(contact) && contact.replace(/\D/g, '').length < 10) {
      this.error.set(this.t().invalidContact);
      return;
    }
    this.sending.set(true);
    try {
      const chat = this.chat();
      if (chat) {
        const message = await this.api.send(chat.id, chat.key, text);
        this.appendMessages([message]);
        this.closed.set(false);
      } else {
        await this.startChat(text, contact);
      }
      this.text.set('');
      this.scrollToEnd();
    } catch (error) {
      this.handleError(error);
    } finally {
      this.sending.set(false);
    }
  }

  protected newChat(): void {
    this.forget();
    this.formOpenedAt = Date.now();
    void this.prepareCaptcha();
  }

  private async startChat(text: string, contact: string): Promise<void> {
    await this.loadConfig();
    const location = this.document.defaultView?.location;
    const params = new URLSearchParams(location?.search ?? '');
    const utm: Record<string, string> = {};
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']) {
      const value = params.get(key);
      if (value) utm[key] = value.slice(0, 200);
    }
    const started = await this.api.start({
      message: text,
      name: this.name().trim() || undefined,
      contact: contact || undefined,
      lang: this.i18n.currentLang(),
      pageUrl: location?.href.slice(0, 500) ?? '',
      referrer: this.document.referrer?.slice(0, 500) || undefined,
      utm: Object.keys(utm).length ? utm : undefined,
      captchaToken: this.captchaToken || undefined,
      website: this.website() || undefined,
      elapsedMs: Date.now() - this.formOpenedAt,
    });
    const stored = { id: started.id, key: started.visitorKey };
    this.chat.set(stored);
    this.writeStored(stored);
    this.messages.set([]);
    this.appendMessages(started.messages);
    this.config.update((config) => (config ? { ...config, online: started.online } : config));
    this.removeCaptcha();
    this.conversions.chatStarted(Boolean(contact));
    this.schedulePoll(POLL_OPEN_MS);
    setTimeout(() => this.firstField()?.nativeElement.focus());
  }

  protected schedulePoll(delay: number): void {
    if (this.pollTimer) clearTimeout(this.pollTimer);
    this.pollTimer = null;
    if (!this.chat()) return;
    this.pollTimer = setTimeout(() => void this.poll(), delay);
  }

  private async poll(): Promise<void> {
    const chat = this.chat();
    if (!chat) return;
    if (this.document.visibilityState === 'hidden') return;
    try {
      const view = await this.api.view(chat.id, chat.key, this.lastSeenAt || undefined);
      const added = this.appendMessages(view.messages);
      this.closed.set(view.status === 'closed');
      this.config.update((config) => (config ? { ...config, online: view.online, replyMinutes: view.replyMinutes } : config));
      if (this.open()) {
        if (added) this.scrollToEnd();
      } else {
        this.unread.update((count) => count + added.filter((m) => m.from === 'admin').length);
      }
    } catch (error) {
      // The chat is gone (or the key no longer matches): start fresh next time.
      if (error instanceof LiveChatError && error.status === 404) {
        this.forget();
        return;
      }
    }
    this.schedulePoll(this.open() ? POLL_OPEN_MS : POLL_CLOSED_MS);
  }

  /** Adds messages not seen yet; returns the new ones. */
  private appendMessages(incoming: LiveChatMessage[]): LiveChatMessage[] {
    const known = new Set(this.messages().map((m) => m.id));
    const added = incoming.filter((m) => !known.has(m.id));
    if (added.length) {
      this.messages.update((list) => [...list, ...added]);
    }
    const last = this.messages().at(-1)?.createdAt;
    if (last && last > this.lastSeenAt) this.lastSeenAt = last;
    return added;
  }

  protected messageText(message: LiveChatMessage): string {
    return message.from === 'system' && message.text === 'offline' ? this.t().offlineNote : message.text;
  }

  private handleError(error: unknown): void {
    if (error instanceof LiveChatError) {
      if (error.status === 404 && this.chat()) {
        this.forget();
        this.formOpenedAt = Date.now();
      }
      if (error.code === 'CAPTCHA_FAILED') void this.prepareCaptcha(true);
      // The API answers in Turkish; show its message there, the generic one elsewhere.
      this.error.set(error.message && this.i18n.currentLang() === 'tr' && error.status !== 0 && error.status < 500 ? error.message : this.t().error);
      return;
    }
    this.error.set(this.t().error);
  }

  private forget(): void {
    this.chat.set(null);
    this.messages.set([]);
    this.closed.set(false);
    this.lastSeenAt = '';
    try {
      this.document.defaultView?.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage blocked.
    }
  }

  private loadConfig(): Promise<void> {
    this.configLoad ??= this.api
      .config()
      .then((config) => this.config.set(config))
      .catch(() => {
        this.configLoad = null;
      });
    return this.configLoad;
  }

  /** Renders Cloudflare Turnstile (only when the API names a site key) for the first message. */
  private async prepareCaptcha(reset = false): Promise<void> {
    const siteKey = this.config()?.captchaSiteKey;
    if (!siteKey || this.chat()) return;
    const turnstile = await this.loadTurnstile();
    const box = this.captchaBox()?.nativeElement;
    if (!turnstile || !box) return;
    if (this.captchaWidget && reset) {
      this.captchaToken = '';
      turnstile.reset(this.captchaWidget);
      return;
    }
    if (this.captchaWidget) return;
    this.captchaWidget = turnstile.render(box, {
      sitekey: siteKey,
      appearance: 'interaction-only',
      language: this.i18n.currentLang(),
      callback: (token: string) => (this.captchaToken = token),
      'expired-callback': () => (this.captchaToken = ''),
    });
  }

  private removeCaptcha(): void {
    const turnstile = this.turnstile();
    if (turnstile && this.captchaWidget) turnstile.remove(this.captchaWidget);
    this.captchaWidget = null;
    this.captchaToken = '';
  }

  private turnstile(): TurnstileApi | undefined {
    return (this.document.defaultView as unknown as { turnstile?: TurnstileApi } | null)?.turnstile;
  }

  private loadTurnstile(): Promise<TurnstileApi | undefined> {
    const ready = this.turnstile();
    if (ready) return Promise.resolve(ready);
    return new Promise((resolve) => {
      let script = this.document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
      if (!script) {
        script = this.document.createElement('script');
        script.src = TURNSTILE_SRC;
        script.async = true;
        this.document.head.appendChild(script);
      }
      script.addEventListener('load', () => resolve(this.turnstile()), { once: true });
      script.addEventListener('error', () => resolve(undefined), { once: true });
    });
  }

  private scrollToEnd(): void {
    setTimeout(() => {
      const list = this.messageList()?.nativeElement;
      if (list) list.scrollTop = list.scrollHeight;
    });
  }

  private readStored(): StoredChat | null {
    try {
      const raw = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Partial<StoredChat>) : null;
      return parsed?.id && parsed.key ? { id: parsed.id, key: parsed.key } : null;
    } catch {
      return null;
    }
  }

  private writeStored(chat: StoredChat): void {
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, JSON.stringify(chat));
    } catch {
      // Storage blocked: the chat lasts for this visit only.
    }
  }
}
