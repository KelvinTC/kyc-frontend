import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { FcbEntity } from '../+state/fcb.models';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FcbService {

  constructor(private apiService: RegistryApiService) {}

  getPaginatedFcb(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<FcbEntity>>(
      `/api/fcb/getall`,
      httpParams
    );
  }

  createFcb(fcbDetails: FcbEntity) {
    return this.apiService.post<FcbEntity>(`/api/fcb/new`, fcbDetails);
  }

  updateFcb(fcbId: string | number, fcbDetails: FcbEntity) {
    return this.apiService.put<FcbEntity>(
      `/client/v1/fcb/${fcbId}`,
      fcbDetails
    );
  }


  getFcbById(fcbId: string | number) {
    return this.apiService.get<FcbEntity>(`/api/fcb/getbyId/${fcbId}`);
    }

  getAllFcb() {
    return this.apiService.get<FcbEntity[]>(`/api/fcb/getall`);
  }
}
