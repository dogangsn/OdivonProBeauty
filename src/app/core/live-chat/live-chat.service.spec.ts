import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { environment } from '../../../environments/environment';
import { LiveChatError, LiveChatService } from './live-chat.service';

describe('LiveChatService', () => {
  const root = `${environment.apiBaseUrl.replace(/\/$/, '')}/public/live-chat`;
  let service: LiveChatService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LiveChatService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('starts a beauty chat', async () => {
    const promise = service.start({ message: 'Merhaba', lang: 'tr', pageUrl: 'https://beauty.odivon.com/', elapsedMs: 4000 });
    const req = http.expectOne(root);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toMatchObject({ message: 'Merhaba', source: 'beauty' });
    req.flush({ success: true, data: { id: 'abcdefghijklmnop', visitorKey: 'k', messages: [], status: 'open' } });
    expect((await promise).visitorKey).toBe('k');
  });

  it('sends the visitor key as a header and ?since when polling', async () => {
    const promise = service.view('abcdefghijklmnop', 'secret', '2026-12-11T10:00:00.000Z');
    const req = http.expectOne((r) => r.url === `${root}/abcdefghijklmnop`);
    expect(req.request.headers.get('x-chat-key')).toBe('secret');
    expect(req.request.params.get('since')).toBe('2026-12-11T10:00:00.000Z');
    req.flush({ success: true, data: { id: 'abcdefghijklmnop', messages: [], status: 'open' } });
    await promise;
  });

  it('turns API errors into LiveChatError with status and code', async () => {
    const promise = service.send('abcdefghijklmnop', 'secret', 'selam');
    http
      .expectOne(`${root}/abcdefghijklmnop/messages`)
      .flush({ success: false, error: { code: 'RATE_LIMITED', message: 'Çok hızlı' } }, { status: 429, statusText: 'Too Many' });
    await expect(promise).rejects.toBeInstanceOf(LiveChatError);
    await expect(promise).rejects.toMatchObject({ status: 429, code: 'RATE_LIMITED', message: 'Çok hızlı' });
  });
});
