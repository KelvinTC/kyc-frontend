import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { KycEntity } from '../+state/kyc.models';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class KycService {

  constructor(private apiService: RegistryApiService) {}

  getPaginatedKyc(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<KycEntity>>(
      `/client/v1/kyc`,
      httpParams
    );
  }

  createKyc(kycDetails: KycEntity) {
    return this.apiService.post<KycEntity>(`/client/v1/kyc`, kycDetails);
  }

  updateKyc(kycId: string | number, kycDetails: KycEntity) {
    return this.apiService.put<KycEntity>(
      `/client/v1/kyc/${kycId}`,
      kycDetails
    );
  }


  getKycById(kycId: string | number) {
    return this.apiService.get<KycEntity>(`/client/v1/kyc/${kycId}`);
  }

  getAllKyc() {
    return this.apiService.get<KycEntity[]>(`/client/v1/kyc/all`);
  }
}
