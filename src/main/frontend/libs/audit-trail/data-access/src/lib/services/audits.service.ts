import { Injectable } from '@angular/core';
import { AuditsEntity } from '../+state/audits.models';
import { Page, RegistryApiService } from '@kyc/shared/data-access';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuditsService {
  constructor(private apiService: RegistryApiService) {}

  getPaginatedAudits(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<AuditsEntity>>(`/cmn/v1/my-audits`, httpParams);
  }

  getPaginatedAdminAudits(tenantId: string, filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<AuditsEntity>>(`/admin/v1/tenant/${tenantId}`, httpParams);
  }


}
