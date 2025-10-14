import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { PropertyOwnershipsEntity } from '../..';

@Injectable({
  providedIn: 'root'
})
export class PropertyOwnershipsService {

  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<PropertyOwnershipsEntity[]>(
      `/api/fcb/ownership`
    );
  }

  updateEntity(entityDetails: PropertyOwnershipsEntity){
    return this.apiService.put<PropertyOwnershipsEntity>(
      `/api/fcb/ownership`,
      entityDetails
    );
  }

  createEntity(entityDetails: PropertyOwnershipsEntity) {
    return this.apiService.post<PropertyOwnershipsEntity>(
      `/api/fcb/ownership`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/ownership/${entityId}`
    );
  }

}
