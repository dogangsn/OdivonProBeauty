import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiSuccess } from '../beauty.model';
import { errorMessage } from '../booking/online-booking.service';

export interface AiAssistantSettings {
  enabled: boolean;
  instructions: string;
}

export interface AiAssistantStatus {
  branchId: string;
  slug: string | null;
  bookingLinkEnabled: boolean;
  aiConfigured: boolean;
  settings: AiAssistantSettings;
  usage: {
    month: string;
    messages: number;
    bookings: number;
    inputTokens: number;
    outputTokens: number;
  };
  whatsapp: {
    configured: boolean;
    number: { phoneNumberId: string; displayPhone: string } | null;
  };
}

export interface AiChatBooking {
  id: string | null;
  serviceName: string;
  staffName: string | null;
  startAt: string;
  dryRun: boolean;
}

export interface AiChatReply {
  conversationId: string;
  reply: string;
  bookings: AiChatBooking[];
}

export interface AiChatLine {
  role: 'user' | 'assistant' | 'error';
  text: string;
  bookings?: AiChatBooking[];
}

/** AI randevu asistanı: panel ayarları, test sohbeti ve müşteri sohbeti uçları. */
@Service()
export class AiAssistantApi {
  private readonly http = inject(HttpClient);
  private readonly root = `${environment.apiBaseUrl.replace(/\/$/, '')}/beauty`;

  status(branchId: string) {
    return this.call(
      this.http.get<ApiSuccess<AiAssistantStatus>>(`${this.root}/ai-assistant`, {
        params: new HttpParams().set('branchId', branchId),
      }),
    );
  }

  saveSettings(body: { branchId: string; enabled?: boolean; instructions?: string }) {
    return this.call(
      this.http.patch<ApiSuccess<AiAssistantSettings>>(`${this.root}/ai-assistant`, body),
    );
  }

  testChat(body: {
    branchId: string;
    message: string;
    conversationId?: string;
    createBookings?: boolean;
  }) {
    return this.call(
      this.http.post<ApiSuccess<AiChatReply>>(`${this.root}/ai-assistant/test-chat`, body),
    );
  }

  linkWhatsapp(body: { branchId: string; phoneNumberId: string; displayPhone?: string }) {
    return this.call(
      this.http.put<ApiSuccess<{ phoneNumberId: string; displayPhone: string }>>(
        `${this.root}/ai-assistant/whatsapp`,
        body,
      ),
    );
  }

  unlinkWhatsapp(branchId: string) {
    return this.call(
      this.http.delete<ApiSuccess<{ removed: boolean }>>(`${this.root}/ai-assistant/whatsapp`, {
        params: new HttpParams().set('branchId', branchId),
      }),
    );
  }

  publicStatus(slug: string) {
    return this.call(this.http.get<ApiSuccess<{ enabled: boolean }>>(`${this.publicUrl(slug)}`));
  }

  publicChat(slug: string, body: { message: string; conversationId?: string }) {
    return this.call(this.http.post<ApiSuccess<AiChatReply>>(this.publicUrl(slug), body));
  }

  /** Meta webhook adresi: WhatsApp kurulumunda Meta paneline girilir. */
  static webhookUrl(): string {
    return `${environment.apiBaseUrl.replace(/\/$/, '')}/beauty/whatsapp/webhook`;
  }

  private publicUrl(slug: string): string {
    return `${this.root}/public/booking/${encodeURIComponent(slug)}/assistant`;
  }

  private async call<T>(request: Observable<ApiSuccess<T>>): Promise<T> {
    try {
      return (await firstValueFrom(request)).data;
    } catch (error) {
      throw new Error(errorMessage(error));
    }
  }
}
