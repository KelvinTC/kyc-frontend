import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { EGovBatchesEntity, EGovEntity, EGovResponse } from '../+state/e-gov.models';
import { HttpParams } from '@angular/common/http';
import { Utilities } from '@kyc/shared/utils';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class EGovService {
  constructor(private apiService: RegistryApiService) {}

  getPaginatedEGov(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<EGovEntity>>(
      `/api/e-gov/getall`,
      httpParams
    );
  }

  getPaginatedEGovBatches(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<EGovBatchesEntity>>(
      `/api/e-gov/getbatches`,
      httpParams
    );
  }

  createEGov(clientId: string) {
    return this.apiService.post<EGovResponse>(`/api/e-gov/validateId`, clientId);
  }

  validateEGovCollection(eGovDetails: string[]) {
    return this.apiService.post<EGovResponse>(`/api/e-gov/validateCollection`, eGovDetails);
  }



  updateEGov(eGovId: string | number, eGovDetails: EGovEntity) {
    return this.apiService.put<EGovEntity>(
      `/client/v1/e-gov/${eGovId}`,
      eGovDetails
    );
  }


  getEGovById(eGovId: string | number) {
    return this.apiService.get<EGovEntity>(`/api/e-gov/${eGovId}`);
  }

  getAllEGov() {
    return this.apiService.get<EGovEntity[]>(`/api/e-gov/getall`);
  }

  // getAllBatches() {
  //   return this.apiService.get<EGovBatchesEntity[]>(`/api/e-gov/getbatches`);
  // }

  downloadBatch(fileId: string | number) {
    return this.apiService.getFile(
      `/api/e-gov/downloadbatch/${fileId}`
      ).pipe(
        tap((data) => {
          Utilities.displayZipFile(data)
        })
      );
  }

  createEGovByFile(context: FormData) {
    return this.apiService.file<EGovResponse[]>(
      `/api/e-gov/validateBatch`,
      context
    );
  }
}
