import { TestBed } from '@angular/core/testing';
import { COOKIE_CONSENT_STORAGE_KEY, CookieConsentService } from './cookie-consent.service';
import { PRESERVED_STORAGE_KEYS } from '../version/version-compare';

describe('CookieConsentService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('shows the banner until the visitor decides', () => {
    const service = TestBed.inject(CookieConsentService);
    expect(service.visible()).toBe(true);
    expect(service.analyticsAllowed()).toBe(false);
    service.rejectAll();
    expect(service.visible()).toBe(false);
    expect(service.analyticsAllowed()).toBe(false);
  });

  it('remembers acceptance across reloads', () => {
    TestBed.inject(CookieConsentService).acceptAll();
    TestBed.resetTestingModule();
    const reloaded = TestBed.inject(CookieConsentService);
    expect(reloaded.decided()).toBe(true);
    expect(reloaded.analyticsAllowed()).toBe(true);
  });

  it('re-opens the banner for changing the choice', () => {
    const service = TestBed.inject(CookieConsentService);
    service.acceptAll();
    service.openSettings();
    expect(service.visible()).toBe(true);
    service.save(false);
    expect(service.visible()).toBe(false);
    expect(service.analyticsAllowed()).toBe(false);
  });

  it('keeps marketing consent separate from analytics', () => {
    const service = TestBed.inject(CookieConsentService);
    service.save(true, false);
    expect(service.analyticsAllowed()).toBe(true);
    expect(service.marketingAllowed()).toBe(false);
    service.acceptAll();
    expect(service.marketingAllowed()).toBe(true);
    service.rejectAll();
    expect(service.analyticsAllowed()).toBe(false);
    expect(service.marketingAllowed()).toBe(false);
  });

  it('asks again when the stored choice predates marketing cookies', () => {
    localStorage.setItem(
      COOKIE_CONSENT_STORAGE_KEY,
      JSON.stringify({ version: 1, analytics: true, decidedAt: '2026-10-24T00:00:00Z' }),
    );
    expect(TestBed.inject(CookieConsentService).decided()).toBe(false);
  });

  it('ignores a corrupt stored value', () => {
    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, '{not json');
    expect(TestBed.inject(CookieConsentService).decided()).toBe(false);
  });

  it('survives the forced app update purge', () => {
    expect(PRESERVED_STORAGE_KEYS).toContain(COOKIE_CONSENT_STORAGE_KEY);
  });
});
