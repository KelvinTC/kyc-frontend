import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { SalariesEntity } from '../..';

@Injectable({
  providedIn: 'root'
})
export class SalariesService {

  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<SalariesEntity[]>(
      `/api/fcb/salary`
    );
  }

  updateEntity(entityDetails: SalariesEntity){
    return this.apiService.put<SalariesEntity>(
      `/api/fcb/salary`,
      entityDetails
    );
  }

  createEntity(entityDetails: SalariesEntity) {
    return this.apiService.post<SalariesEntity>(
      `/api/fcb/salary`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/salary/${entityId}`
    );
  }

}
