import { Injectable } from '@angular/core';
import { PasswordPolicyEntity } from '../+state/password-policy.models';
import { Page, RegistryApiService } from '@kyc/shared/data-access';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PasswordPolicyService {
  constructor(private apiService: RegistryApiService) {}

  getPaginatedPasswordPolicy(filters?: any){
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<PasswordPolicyEntity>>(
      `/admin/v1/password-policy`,
      httpParams
    );
  }

  getPasswordPolicy() {
    return this.apiService.get<PasswordPolicyEntity>(`/cmn/v1/password-policy`);
  }

  updatePasswordPolicy(policy: PasswordPolicyEntity) {
    return this.apiService.put<PasswordPolicyEntity>(
      `/cmn/v1/password-policy`,
      policy
    );
  }
}
