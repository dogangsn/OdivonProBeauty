import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PartnerClaimResult, claimPendingPartner } from './partner-code';

/** Sends a pending sales partner code (see partner-code.ts); call it only for the salon owner. */
@Injectable({ providedIn: 'root' })
export class PartnerClaim {
  private readonly http = inject(HttpClient);

  run(): Promise<PartnerClaimResult> {
    return claimPendingPartner((body) =>
      firstValueFrom(this.http.post(`${environment.apiBaseUrl}/partners/attribution/claim`, body)),
    );
  }
}
