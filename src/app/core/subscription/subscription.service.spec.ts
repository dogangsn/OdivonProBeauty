import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, describe, expect, it } from 'vitest';
import { SubscriptionService } from './subscription.service';

const STATUS = /\/beauty\/saas-billing\/status$/;

describe('SubscriptionService', () => {
  let service: SubscriptionService;
  let http: HttpTestingController;

  function setup(): void {
    TestBed.configureTestingModule({
      providers: [
        SubscriptionService,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([
          { path: 'subscription', component: class {} },
          { path: 'dashboard', component: class {} },
        ]),
      ],
    });
    service = TestBed.inject(SubscriptionService);
    http = TestBed.inject(HttpTestingController);
  }

  const flushStatus = (data: Record<string, unknown>) =>
    http.expectOne((req) => STATUS.test(req.url)).flush({ success: true, data });

  beforeEach(() => localStorage.clear());
  afterEach(() => TestBed.resetTestingModule());

  it('does not invent a local 14-day trial before MainApi answers', () => {
    setup();
    expect(service.loaded()).toBe(false);
    expect(service.isLocked()).toBe(false);
    expect(service.isInTrial()).toBe(false);
    expect(service.daysLeft()).not.toBe(14);
  });

  it('locks an expired center with the days MainApi reports (management panel source)', async () => {
    setup();
    flushStatus({
      membershipStatus: 'expired',
      subscriptionEndsAt: '2026-11-04T00:00:00.000Z',
      daysLeft: -8,
      inGrace: false,
    });
    await Promise.resolve();
    expect(service.loaded()).toBe(true);
    expect(service.isLocked()).toBe(true);
    expect(service.daysLeft()).toBe(-8);
    expect(service.canAccessRoute('/appointments')).toBe(false);
    expect(service.canAccessRoute('/subscription')).toBe(true);
  });

  it('ignores an old browser-made trial and asks MainApi instead', async () => {
    localStorage.setItem(
      'odivon_beauty_subscription',
      JSON.stringify({
        membershipStatus: 'trial',
        daysLeft: 14,
        isLocked: false,
        trialEndsAt: '2099-01-01T00:00:00Z',
      }),
    );
    setup();
    expect(service.loaded()).toBe(false);
    flushStatus({ membershipStatus: 'expired', daysLeft: -8 });
    await Promise.resolve();
    expect(service.isLocked()).toBe(true);
  });

  it('keeps the panel open during the grace period and shows it', async () => {
    setup();
    flushStatus({ membershipStatus: 'active', daysLeft: -1, inGrace: true });
    await Promise.resolve();
    expect(service.isLocked()).toBe(false);
    expect(service.statusBadge().text).toContain('ek süre');
  });

  it('locks immediately when an API call is refused with SUBSCRIPTION_REQUIRED', () => {
    setup();
    service.markExpired();
    expect(service.isLocked()).toBe(true);
  });

  it('does not unlock when MainApi refuses the subscription', async () => {
    setup();
    flushStatus({ membershipStatus: 'expired', daysLeft: -8 });
    await Promise.resolve();
    const pending = service.subscribe('pro', 'yearly', 'Dr. Özge');
    http
      .expectOne((req) => req.url.endsWith('/beauty/saas-billing/subscribe'))
      .flush(
        { error: { message: 'Demo abonelik aktivasyonu kapalıdır' } },
        { status: 400, statusText: 'Bad Request' },
      );
    const result = await pending;
    expect(result.success).toBe(false);
    expect(result.message).toContain('kapalıdır');
    expect(service.isLocked()).toBe(true);
  });
});
