import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiSuccess } from '../beauty.model';

export type LiveChatSender = 'visitor' | 'admin' | 'system';

export interface LiveChatMessage {
  id: string;
  from: LiveChatSender;
  text: string;
  createdAt: string;
}

export interface LiveChatConfig {
  online: boolean;
  replyMinutes: number;
  captchaSiteKey: string | null;
  maxLength: number;
}

export interface LiveChatView {
  id: string;
  status: 'open' | 'closed';
  messages: LiveChatMessage[];
  lastMessageAt: string;
  online: boolean;
  replyMinutes: number;
}

export interface StartLiveChatInput {
  message: string;
  name?: string;
  contact?: string;
  lang: string;
  pageUrl: string;
  referrer?: string;
  utm?: Record<string, string>;
  captchaToken?: string;
  website?: string;
  elapsedMs: number;
}

export class LiveChatError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
  }
}

/** MainApi public live chat (public/live-chat). A chat is opened with its visitor key. */
@Service()
export class LiveChatService {
  private readonly http = inject(HttpClient);
  private readonly root = `${environment.apiBaseUrl.replace(/\/$/, '')}/public/live-chat`;

  config(): Promise<LiveChatConfig> {
    return this.call(this.http.get<ApiSuccess<LiveChatConfig>>(`${this.root}/config`));
  }

  start(input: StartLiveChatInput): Promise<LiveChatView & { visitorKey: string }> {
    return this.call(
      this.http.post<ApiSuccess<LiveChatView & { visitorKey: string }>>(this.root, { ...input, source: 'beauty' }),
    );
  }

  view(id: string, key: string, since?: string): Promise<LiveChatView> {
    const params = since ? new HttpParams().set('since', since) : undefined;
    return this.call(
      this.http.get<ApiSuccess<LiveChatView>>(`${this.root}/${encodeURIComponent(id)}`, {
        headers: this.keyHeader(key),
        params,
      }),
    );
  }

  send(id: string, key: string, text: string): Promise<LiveChatMessage> {
    return this.call(
      this.http.post<ApiSuccess<LiveChatMessage>>(
        `${this.root}/${encodeURIComponent(id)}/messages`,
        { text },
        { headers: this.keyHeader(key) },
      ),
    );
  }

  private keyHeader(key: string): HttpHeaders {
    return new HttpHeaders({ 'x-chat-key': key });
  }

  private async call<T>(request: Observable<ApiSuccess<T>>): Promise<T> {
    try {
      const response = await firstValueFrom(request);
      return response.data;
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        const body = error.error as { message?: string | string[]; code?: string; error?: { message?: string; code?: string } } | null;
        const raw = body?.error?.message ?? body?.message;
        const message = Array.isArray(raw) ? raw.join(', ') : raw;
        throw new LiveChatError(message || '', error.status, body?.error?.code ?? body?.code);
      }
      throw new LiveChatError('', 0);
    }
  }
}
