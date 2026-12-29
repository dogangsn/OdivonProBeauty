import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { vi } from 'vitest';
import Swal from 'sweetalert2';
import { BranchService } from '../../core/branch.service';
import { buildWhatsAppShareUrl, PaymentLink } from '../../core/payment-link/payment-link.model';
import { OnlinePaymentsApi } from '../../core/payment-link/online-payments.service';
import { PaymentLinks } from './payment-links';

const LINKS = [
  { id: 'l1', linkCode: 'AAAA222222', status: 'paid', amount: 250, paymentType: 'deposit', customerName: 'Ece', customerPhone: '05321112233', title: 'Kapora', shortUrl: '/pay/AAAA222222', branchId: 'b1', expiresAt: '' },
  { id: 'l2', linkCode: 'BBBB333333', status: 'pending', amount: 1000, paymentType: 'custom', customerName: 'Can', customerPhone: '05321112244', title: 'Ödeme', shortUrl: '/pay/BBBB333333', branchId: 'b1', expiresAt: '' },
  { id: 'l3', linkCode: 'CCCC444444', status: 'expired', amount: 500, paymentType: 'deposit', customerName: 'Su', customerPhone: '05321112255', title: 'Kapora', shortUrl: '/pay/CCCC444444', branchId: 'b1', expiresAt: '' },
] as PaymentLink[];

describe('PaymentLinks page', () => {
  let api: Record<string, ReturnType<typeof vi.fn>>;

  beforeEach(async () => {
    vi.spyOn(Swal, 'fire').mockResolvedValue({ isConfirmed: true, isDenied: false, isDismissed: false, value: true } as never);
    api = {
      links: vi.fn().mockResolvedValue(LINKS),
      keys: vi.fn().mockResolvedValue({ provider: 'iyzico', configured: true, enabled: true, mode: 'sandbox', apiKeyHint: '••••1234', secretKeyHint: '••••5678', lastTest: null, updatedAt: null }),
      policy: vi.fn().mockResolvedValue({ branchId: 'b1', cardPaymentsReady: true, termsText: 'x', policy: { enabled: true, mode: 'fixed', fixedAmount: 300, percent: 20, holdMinutes: 30, freeCancelHours: 24, lateCancelFeePercent: 100, note: '' } }),
      createLink: vi.fn().mockResolvedValue({ ...LINKS[1], id: 'l4', linkCode: 'DDDD555555' }),
      cancelLink: vi.fn().mockResolvedValue({}),
    };
    const branch = signal({ id: 'b1', name: 'Merkez' });
    await TestBed.configureTestingModule({
      imports: [PaymentLinks],
      providers: [
        { provide: OnlinePaymentsApi, useValue: api },
        { provide: BranchService, useValue: { ensureBranches: vi.fn().mockResolvedValue([]), currentBranch: branch } },
      ],
    }).compileComponents();
  });

  afterEach(() => vi.restoreAllMocks());

  async function create() {
    const fixture = TestBed.createComponent(PaymentLinks);
    await vi.waitFor(() => expect(fixture.componentInstance.loading()).toBe(false));
    return fixture.componentInstance;
  }

  it('loads real links and computes the totals from them', async () => {
    const page = await create();
    expect(api['links']).toHaveBeenCalledWith('b1');
    expect(page.stats().totalPaidAmount).toBe(250);
    expect(page.stats().pendingAmount).toBe(1000);
    expect(page.stats().conversionRatePercent).toBe(50);
    expect(page.paidDepositCount()).toBe(1);
    expect(page.policy().fixedAmount).toBe(300);
  });

  it('creates a link through the API for the current branch', async () => {
    const page = await create();
    page.openCreateModal();
    page.newCustomerName.set('Deniz');
    page.newCustomerPhone.set('0532 111 22 66');
    await page.savePaymentLink();
    expect(api['createLink']).toHaveBeenCalledWith(expect.objectContaining({ branchId: 'b1', customerName: 'Deniz', paymentType: 'deposit', amount: 300 }));
    expect(page.paymentLinks()[0].linkCode).toBe('DDDD555555');
  });

  it('filters by status and search', async () => {
    const page = await create();
    page.statusFilter.set('pending');
    expect(page.filteredLinks().map((l) => l.id)).toEqual(['l2']);
    page.statusFilter.set('all');
    page.searchQuery.set('cccc');
    expect(page.filteredLinks().map((l) => l.id)).toEqual(['l3']);
  });

  it('builds the WhatsApp share URL', () => {
    const url = buildWhatsAppShareUrl('+90 532 111 22 33', 'Ece', 'Kapora', 250, '/pay/AAAA222222');
    expect(url).toContain('https://wa.me/905321112233');
    expect(decodeURIComponent(url)).toContain('/pay/AAAA222222');
  });
});
