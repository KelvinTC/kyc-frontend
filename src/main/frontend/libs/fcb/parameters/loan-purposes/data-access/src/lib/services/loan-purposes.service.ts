import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { LoanPurposesEntity } from '../..';

@Injectable({
  providedIn: 'root'
})
export class LoanPurposesService {
  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<LoanPurposesEntity[]>(
      `/api/fcb/loan-purpose`
    );
  }

  updateEntity(entityDetails: LoanPurposesEntity){
    return this.apiService.put<LoanPurposesEntity>(
      `/api/fcb/loan-purpose`,
      entityDetails
    );
  }

  createEntity(entityDetails: LoanPurposesEntity) {
    return this.apiService.post<LoanPurposesEntity>(
      `/api/fcb/loan-purpose`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/loan-purpose/${entityId}`
    );
  }

}
