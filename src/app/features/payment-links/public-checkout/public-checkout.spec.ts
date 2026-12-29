import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { vi } from 'vitest';
import { OnlinePaymentsApi, PublicPayLink } from '../../../core/payment-link/online-payments.service';
import { PublicCheckout } from './public-checkout';

const LINK: PublicPayLink = {
  code: 'ABCDEFGH23',
  title: 'Cilt bakımı randevu kaporası',
  description: '',
  amount: 250,
  paymentType: 'deposit',
  status: 'pending',
  expiresAt: '2030-01-01T10:00:00Z',
  paidAt: null,
  transactionId: null,
  customerName: 'Ece K.',
  businessName: 'Lumiere',
  logoUrl: null,
  branchName: 'Merkez',
  branchPhone: '',
  appointment: { serviceName: 'Cilt bakımı', staffName: 'Ayşe', startAt: '2030-01-02T10:00:00+03:00', status: 'awaiting_deposit' },
  cancellationTerms: 'Randevudan 24 saat öncesine kadar ücretsiz iptal edebilirsiniz.',
  cardPaymentsReady: true,
};

async function setup(query: Record<string, string>, api: Partial<OnlinePaymentsApi>) {
  await TestBed.configureTestingModule({
    imports: [PublicCheckout],
    providers: [
      { provide: OnlinePaymentsApi, useValue: api },
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ linkId: 'ABCDEFGH23' }), queryParamMap: convertToParamMap(query) } },
      },
    ],
  }).compileComponents();
  const fixture = TestBed.createComponent(PublicCheckout);
  await vi.waitFor(() => expect(fixture.componentInstance.loading()).toBe(false));
  return fixture.componentInstance;
}

describe('PublicCheckout (/pay/<code>)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows the open link and starts the iyzico checkout with the server amount', async () => {
    const publicCheckout = vi.fn().mockRejectedValue(new Error('Bu ödeme bağlantısı artık geçerli değil.'));
    const page = await setup({}, { publicLink: vi.fn().mockResolvedValue(LINK), publicCheckout });
    expect(page.state()).toBe('open');
    await page.pay();
    expect(publicCheckout).toHaveBeenCalledWith('ABCDEFGH23');
    expect(page.checkoutError()).toContain('geçerli değil');
    expect(page.redirecting()).toBe(false);
  });

  it('reads the result from the server after iyzico returns', async () => {
    const publicLink = vi.fn()
      .mockResolvedValueOnce(LINK)
      .mockResolvedValueOnce({ ...LINK, status: 'paid', paidAt: '2030-01-01T09:00:00Z' });
    const publicSession = vi.fn().mockResolvedValue({ id: 's1', status: 'succeeded', amountKurus: 25000, mode: 'sandbox' });
    const page = await setup({ paymentSession: 's1', status: 'succeeded' }, { publicLink, publicSession });
    expect(publicSession).toHaveBeenCalledWith('ABCDEFGH23', 's1');
    expect(page.state()).toBe('paid');
  });

  it('shows a closed state for an expired link', async () => {
    const page = await setup({}, { publicLink: vi.fn().mockResolvedValue({ ...LINK, status: 'expired' }) });
    expect(page.state()).toBe('closed');
  });
});
