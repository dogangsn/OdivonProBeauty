import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiClient } from '../../core/api-client';
import { BranchService } from '../../core/branch.service';
import { EntityLookupService } from '../../core/entity-lookup.service';
import { SmsService } from '../../core/sms/sms.service';
import { SmsSettings } from './sms-settings';

describe('SmsSettings Component', () => {
  let fixture: ComponentFixture<SmsSettings>;
  let component: SmsSettings;
  let apiMock: Record<string, ReturnType<typeof vi.fn>>;
  let branchServiceMock: {
    ensureBranches: ReturnType<typeof vi.fn>;
    branches: ReturnType<typeof vi.fn>;
    activeBranchId: ReturnType<typeof vi.fn>;
    currentBranch: ReturnType<typeof vi.fn>;
  };
  let entityLookupMock: {
    ensure: ReturnType<typeof vi.fn>;
    getRecords: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    localStorage.clear();

    apiMock = {
      list: vi.fn().mockReturnValue(of({ success: true, data: [] })),
      get: vi.fn().mockReturnValue(of({ success: true, data: {} })),
      create: vi.fn().mockReturnValue(of({ success: true, data: { id: 'doc_seeded_1' } })),
      update: vi.fn().mockReturnValue(of({ success: true, data: { id: 'doc_updated_1' } })),
      remove: vi.fn().mockReturnValue(of({ success: true, data: { id: 'doc_removed_1' } })),
      request: vi.fn().mockReturnValue(of({ success: true, data: {} })),
    };

    branchServiceMock = {
      ensureBranches: vi.fn().mockResolvedValue([]),
      branches: vi.fn().mockReturnValue([]),
      activeBranchId: vi.fn().mockReturnValue('branch_center_1'),
      currentBranch: vi.fn().mockReturnValue({ id: 'branch_center_1', name: 'Merkez Şube' }),
    };

    entityLookupMock = {
      ensure: vi.fn().mockResolvedValue([]),
      getRecords: vi.fn().mockReturnValue([
        { id: 'cust_1', fullName: 'Ayşe Kaya', phone: '+90 532 111 22 33' },
        { id: 'cust_2', fullName: 'Fatma Demir', phone: '+90 533 444 55 66' },
      ]),
    };

    await TestBed.configureTestingModule({
      imports: [SmsSettings],
      providers: [
        SmsService,
        { provide: ApiClient, useValue: apiMock },
        { provide: BranchService, useValue: branchServiceMock },
        { provide: EntityLookupService, useValue: entityLookupMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SmsSettings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('initializes with popular SMS providers (Netgsm, İleti Merkezi, Mutlucell, VatanSMS, Twilio)', () => {
    expect(component['providers']().length).toBeGreaterThanOrEqual(5);
    const providerNames = component['providers']().map((p) => p.name);
    expect(providerNames).toContain('Netgsm');
    expect(providerNames).toContain('İleti Merkezi');
    expect(providerNames).toContain('Mutlucell');
    expect(providerNames).toContain('VatanSMS');
    expect(providerNames).toContain('Twilio Global');
  });

  it('starts without fake credentials, balances or a default', () => {
    for (const p of component['providers']()) {
      expect(p.balance).toBe(0);
      expect(p.isDefault).toBe(false);
      expect(p.credentials.password).toBeUndefined();
    }
    expect(component['logs']().length).toBe(0);
  });

  it('allows changing the default provider', () => {
    component['setDefaultProvider']('iletimerkezi');
    expect(component['defaultProvider']().id).toBe('iletimerkezi');
    expect(component['defaultProvider']().isDefault).toBe(true);
  });

  it('saves, then tests the connection through MainApi and makes it the default', async () => {
    apiMock['request'].mockImplementation((method: string, path: string) =>
      path === 'beauty/sms/test-provider'
        ? of({ success: true, data: { ok: true, balance: 1200, message: 'Mevcut bakiye', testedAt: '2026-12-28T10:00:00Z' } })
        : of({ success: true, data: { configured: true, providerId: 'netgsm', providerName: 'Netgsm', problem: null } }),
    );
    const netgsm = component['providers']().find((p) => p.id === 'netgsm')!;
    component['openConfigModal'](netgsm);
    component['configUsername'].set('8501234567');
    component['configPassword'].set('gizli');
    component['configOriginator'].set('SALONUM');

    await component['testProviderConnection']();

    expect(apiMock['request']).toHaveBeenCalledWith('POST', 'beauty/sms/test-provider', { providerId: 'netgsm' });
    expect(component['testConnectionSuccess']()).toBe(true);
    const updated = component['providers']().find((p) => p.id === 'netgsm')!;
    expect(updated.lastTestStatus).toBe('success');
    expect(updated.balance).toBe(1200);
    expect(updated.isDefault).toBe(true);
    expect(updated.credentials.username).toBe('8501234567');
  });

  it('shows the provider error when a test SMS is refused', async () => {
    apiMock['request'].mockReturnValue(
      of({
        success: true,
        data: {
          ok: false,
          error: 'Netgsm 30: geçersiz kullanıcı',
          log: { id: 'log1', recipientPhone: '+905329990011', status: 'failed', messageContent: 'x', sentAt: '2026-12-28T10:00:00Z' },
        },
      }),
    );
    const netgsm = component['providers']().find((p) => p.id === 'netgsm')!;
    component['testSmsProvider'].set(netgsm);
    component['testSmsPhone'].set('+90 532 999 00 11');

    await component['sendTestSms']();

    expect(component['testSmsOk']()).toBe(false);
    expect(component['testSmsFeedback']()).toContain('Netgsm 30');
    expect(component['logs']()[0]?.status).toBe('failed');
  });

  it('edits SMS template and appends dynamic placeholders', async () => {
    const tmpl = component['templates']()[0]!;
    component['openTemplateModal'](tmpl);

    expect(component['templateTitle']()).toBe(tmpl.title);
    component['insertPlaceholder']('uzman_adi');
    expect(component['templateContent']()).toContain('{{uzman_adi}}');

    await component['saveTemplate']();
    expect(component['templateModalOpen']()).toBe(false);
  });

  it('sends direct SMS through MainApi and records the log', async () => {
    apiMock['request'].mockReturnValue(
      of({
        success: true,
        data: {
          ok: true,
          error: null,
          log: {
            id: 'log2',
            recipientPhone: '+905331112233',
            recipientName: 'Hande Erçel',
            status: 'delivered',
            messageContent: 'Randevunuz onaylandı.',
            sentAt: new Date().toISOString(),
          },
        },
      }),
    );
    component['directPhone'].set('+90 533 111 22 33');
    component['directName'].set('Hande Erçel');
    component['directMessage'].set('Randevunuz onaylandı.');

    await component['sendDirectSms']();

    expect(apiMock['request']).toHaveBeenCalledWith(
      'POST',
      'beauty/sms/send',
      expect.objectContaining({ phone: '+90 533 111 22 33', branchId: 'branch_center_1' }),
    );
    expect(component['directOk']()).toBe(true);
    expect(component['stats']().totalSentThisMonth).toBe(1);
    component['logStatusFilter'].set('delivered');
    expect(component['filteredLogs']().length).toBe(1);
  });

  it('selects customer from list and populates direct recipient information', () => {
    component['onDirectCustomerChange']('cust_1');
    expect(component['directCustomerId']()).toBe('cust_1');
    expect(component['directName']()).toBe('Ayşe Kaya');
    expect(component['directPhone']()).toBe('+90 532 111 22 33');

    component['clearSelectedCustomer']();
    expect(component['directCustomerId']()).toBe('');
    expect(component['directName']()).toBe('');
    expect(component['directPhone']()).toBe('');
  });

  it('triggers remote data sync successfully', async () => {
    await component['refreshData']();
    expect(apiMock['list']).toHaveBeenCalled();
  });
});
