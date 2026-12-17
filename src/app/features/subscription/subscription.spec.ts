import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { SubscriptionService } from '../../core/subscription/subscription.service';
import { Subscription } from './subscription';

describe('Subscription Component', () => {
  let fixture: ComponentFixture<Subscription>;
  let component: Subscription;
  let subService: SubscriptionService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Subscription],
      providers: [
        SubscriptionService,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([
          { path: 'subscription', component: class {} },
          { path: 'dashboard', component: class {} },
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Subscription);
    component = fixture.componentInstance;
    subService = TestBed.inject(SubscriptionService);
    fixture.detectChanges();
  });

  it('renders all 3 SaaS plans (Starter, Pro, Elite)', () => {
    expect(subService.plans.length).toBe(3);
    const planNames = subService.plans.map((p) => p.name);
    expect(planNames).toContain('Butik Salon');
    expect(planNames).toContain('Güzellik Merkezi');
    expect(planNames).toContain('Zincir & Poliklinik');
  });

  it('toggles billing cycle between monthly and yearly', () => {
    expect(component['selectedCycle']()).toBe('monthly');
    component['setCycle']('yearly');
    expect(component['selectedCycle']()).toBe('yearly');
  });

  it('opens checkout modal for a selected plan', () => {
    const proPlan = subService.plans.find((p) => p.id === 'pro')!;
    component['openCheckout'](proPlan);

    expect(component['checkoutModalOpen']()).toBe(true);
    expect(component['selectedPlanForCheckout']()?.id).toBe('pro');
    expect(component['checkoutSummary']().total).toBe(proPlan.monthlyPrice);
  });

  it('does not ask for card details; it starts a PayTR checkout via MainApi', async () => {
    const http = TestBed.inject(HttpTestingController);
    const el: HTMLElement = fixture.nativeElement;
    const proPlan = subService.plans.find((p) => p.id === 'pro')!;
    component['openCheckout'](proPlan);
    fixture.detectChanges();
    expect(el.querySelector('#checkoutCardNumber')).toBeNull();
    expect(el.textContent).toContain('PayTR');

    // Eksik bilgi: istek gitmez.
    await component['startPayment']();
    expect(component['paymentError']()).not.toBe('');
    http.expectNone((req) => req.url.endsWith('/payments/saas-orders'));

    component['buyerName'].set('Ayşe');
    component['buyerSurname'].set('Yılmaz');
    component['identityNumber'].set('12345678901');
    component['buyerEmail'].set('ayse@example.com');
    component['buyerPhone'].set('0532 111 22 33');
    component['buyerAddress'].set('Moda Cad. 1');
    component['buyerCity'].set('İstanbul');
    const redirected: string[] = [];
    component['redirect'] = (url: string) => redirected.push(url);

    const done = component['startPayment']();
    const order = http.expectOne((req) => req.url.endsWith('/payments/saas-orders'));
    expect(order.request.body).toEqual({ planId: 'pro', billingCycle: 'monthly' });
    order.flush({ success: true, data: { id: 'order-1', planId: 'pro', billingCycle: 'monthly', amountKurus: 19900 } });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const checkout = http.expectOne((req) => req.url.endsWith('/payments/checkout'));
    expect(checkout.request.body).toMatchObject({
      source: 'saas_subscription',
      sourceId: 'order-1',
      identityNumber: '12345678901',
      gsmNumber: '+905321112233',
    });
    expect(JSON.stringify(checkout.request.body)).not.toMatch(/card|cvv/i);
    checkout.flush({ success: true, data: { id: 'sess-1', status: 'pending', paymentPageUrl: 'https://www.paytr.com/odeme/guvenli/tok' } });
    await done;

    expect(redirected).toEqual(['https://www.paytr.com/odeme/guvenli/tok']);
  });

  it('shows the MainApi reason when online payment is not available', async () => {
    const http = TestBed.inject(HttpTestingController);
    component['openCheckout'](subService.plans[0]);
    component['buyerName'].set('Ayşe');
    component['buyerSurname'].set('Yılmaz');
    component['identityNumber'].set('12345678901');
    component['buyerEmail'].set('ayse@example.com');
    component['buyerPhone'].set('5321112233');
    component['buyerAddress'].set('Moda Cad. 1');
    component['buyerCity'].set('İstanbul');

    const done = component['startPayment']();
    http.expectOne((req) => req.url.endsWith('/payments/saas-orders')).flush({ success: true, data: { id: 'o2' } });
    await new Promise((resolve) => setTimeout(resolve, 0));
    http
      .expectOne((req) => req.url.endsWith('/payments/checkout'))
      .flush({ success: false, error: { message: 'Online subscription payment is not available yet' } }, { status: 409, statusText: 'Conflict' });
    await done;

    expect(component['paymentError']()).toContain('Online ödeme şu anda kullanılamıyor');
    expect(component['paymentProcessing']()).toBe(false);
  });
});
