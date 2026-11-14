import { Component, inject, input, resource, signal } from '@angular/core';
import { AiAssistantApi } from '../../core/ai-assistant/ai-assistant.service';
import { AiChat, AiChatSender } from './ai-chat';

/** Müşteri randevu sayfasındaki sohbet balonu; salon asistanı açmadıysa hiç görünmez. */
@Component({
  selector: 'app-assistant-bubble',
  imports: [AiChat],
  template: `
    @if (enabled.hasValue() && enabled.value()) {
      @if (open()) {
        <section
          class="fixed bottom-20 right-4 z-50 flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          role="dialog"
          aria-label="Randevu asistanı"
        >
          <header
            class="flex items-center justify-between gap-2 bg-indigo-600 px-4 py-3 text-white"
          >
            <div>
              <strong class="block text-sm">Randevu asistanı</strong>
              <span class="block text-xs opacity-80"
                >Boş saatleri görür, randevunuzu oluşturur</span
              >
            </div>
            <button
              type="button"
              class="rounded-lg p-1 hover:bg-white/20"
              aria-label="Kapat"
              (click)="open.set(false)"
            >
              <span class="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
          </header>
          <app-ai-chat
            class="flex-1 min-h-0"
            [sender]="send"
            title="Randevu asistanı"
            inputId="assistant-bubble-input"
          />
        </section>
      }
      <button
        type="button"
        class="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-xl hover:bg-indigo-700"
        [attr.aria-expanded]="open()"
        (click)="open.set(!open())"
      >
        <span class="material-symbols-outlined" aria-hidden="true">{{
          open() ? 'close' : 'chat'
        }}</span>
        {{ open() ? 'Kapat' : 'Yazarak randevu al' }}
      </button>
    }
  `,
})
export class AssistantBubble {
  private readonly api = inject(AiAssistantApi);
  readonly slug = input.required<string>();
  protected readonly open = signal(false);
  protected readonly enabled = resource({
    params: () => this.slug() || undefined,
    loader: async ({ params }) => {
      try {
        return (await this.api.publicStatus(params)).enabled;
      } catch {
        return false;
      }
    },
  });
  protected readonly send: AiChatSender = (message, conversationId) =>
    this.api.publicChat(this.slug(), { message, conversationId });
}
