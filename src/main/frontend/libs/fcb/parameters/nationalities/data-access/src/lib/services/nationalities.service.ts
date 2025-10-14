import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { NationalitiesEntity } from '../..';

@Injectable({
  providedIn: 'root'
})
export class NationalitiesService {

  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<NationalitiesEntity[]>(
      `/api/fcb/nationality`
    );
  }

  updateEntity(entityDetails: NationalitiesEntity){
    return this.apiService.put<NationalitiesEntity>(
      `/api/fcb/nationality`,
      entityDetails
    );
  }

  createEntity(entityDetails: NationalitiesEntity) {
    return this.apiService.post<NationalitiesEntity>(
      `/api/fcb/nationality`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/nationality/${entityId}`
    );
  }

}
