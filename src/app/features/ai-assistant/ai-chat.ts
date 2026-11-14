import { Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { AiChatLine, AiChatReply } from '../../core/ai-assistant/ai-assistant.service';

export type AiChatSender = (message: string, conversationId?: string) => Promise<AiChatReply>;

/** Sohbet penceresi: panel testi ve müşteri randevu sayfası aynı bileşeni kullanır. */
@Component({
  selector: 'app-ai-chat',
  template: `
    <div class="flex h-full min-h-0 flex-col">
      <div
        #scroller
        class="flex-1 min-h-0 overflow-y-auto grid content-start gap-2 p-3"
        role="log"
        aria-live="polite"
        [attr.aria-label]="title()"
      >
        @if (lines().length === 0) {
          <p class="m-auto max-w-xs py-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {{ placeholder() }}
          </p>
        }
        @for (line of lines(); track $index) {
          <div
            class="max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm"
            [class]="bubble(line.role)"
          >
            {{ line.text }}
            @for (b of line.bookings ?? []; track $index) {
              <span
                class="mt-2 flex items-center gap-1 rounded-lg bg-white/70 px-2 py-1 text-xs font-bold text-emerald-700 dark:bg-slate-900/60 dark:text-emerald-300"
              >
                <span class="material-symbols-outlined icon-size-4" aria-hidden="true"
                  >event_available</span
                >
                {{ b.dryRun ? 'Test: kaydedilmedi' : 'Randevu oluşturuldu' }} ·
                {{ b.serviceName }} ·
                {{ when(b.startAt) }}
              </span>
            }
          </div>
        }
        @if (sending()) {
          <div
            class="justify-self-start rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:bg-slate-800"
          >
            Yazıyor…
          </div>
        }
      </div>
      <form
        class="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-700"
        (submit)="send($event)"
      >
        <label class="sr-only" [for]="inputId()">Mesajınız</label>
        <input
          [id]="inputId()"
          class="odv-input flex-1"
          autocomplete="off"
          maxlength="2000"
          placeholder="Mesajınızı yazın…"
          [value]="draft()"
          (input)="draft.set($any($event.target).value)"
          [disabled]="sending()"
        />
        <button
          type="submit"
          class="odv-btn-primary"
          [disabled]="sending() || !draft().trim()"
          aria-label="Gönder"
        >
          <span class="material-symbols-outlined icon-size-4" aria-hidden="true">send</span>
        </button>
      </form>
    </div>
  `,
  host: { class: 'block h-full' },
})
export class AiChat {
  readonly sender = input.required<AiChatSender>();
  readonly title = input('AI asistan sohbeti');
  readonly placeholder = input('Merhaba! Hangi hizmet için randevu almak istersiniz?');
  readonly inputId = input('ai-chat-input');

  protected readonly lines = signal<AiChatLine[]>([]);
  protected readonly draft = signal('');
  protected readonly sending = signal(false);
  private conversationId: string | undefined;
  private readonly scroller = viewChild<ElementRef<HTMLElement>>('scroller');

  reset(): void {
    this.lines.set([]);
    this.conversationId = undefined;
  }

  protected bubble(role: AiChatLine['role']): string {
    if (role === 'user') return 'justify-self-end bg-indigo-600 text-white';
    if (role === 'error')
      return 'justify-self-start bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
    return 'justify-self-start bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100';
  }

  protected when(iso: string): string {
    const date = new Date(iso);
    return Number.isNaN(date.getTime())
      ? iso
      : date.toLocaleString('tr-TR', {
          timeZone: 'Europe/Istanbul',
          day: 'numeric',
          month: 'long',
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
        });
  }

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    const message = this.draft().trim();
    if (!message || this.sending()) return;
    this.draft.set('');
    this.push({ role: 'user', text: message });
    this.sending.set(true);
    try {
      const reply = await this.sender()(message, this.conversationId);
      this.conversationId = reply.conversationId;
      this.push({ role: 'assistant', text: reply.reply, bookings: reply.bookings });
    } catch (error) {
      this.push({
        role: 'error',
        text: error instanceof Error ? error.message : 'Mesaj gönderilemedi.',
      });
    } finally {
      this.sending.set(false);
    }
  }

  private push(line: AiChatLine): void {
    this.lines.update((list) => [...list, line]);
    queueMicrotask(() => {
      const el = this.scroller()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }
}
