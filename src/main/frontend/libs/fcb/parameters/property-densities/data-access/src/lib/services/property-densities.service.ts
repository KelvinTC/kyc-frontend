import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { PropertyDensitiesEntity } from '../..';

@Injectable({
  providedIn: 'root'
})
export class PropertyDensitiesService {

  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<PropertyDensitiesEntity[]>(
      `/api/fcb/density`
    );
  }

  updateEntity(entityDetails: PropertyDensitiesEntity){
    return this.apiService.put<PropertyDensitiesEntity>(
      `/api/fcb/density`,
      entityDetails
    );
  }

  createEntity(entityDetails: PropertyDensitiesEntity) {
    return this.apiService.post<PropertyDensitiesEntity>(
      `/api/fcb/density`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/density/${entityId}`
    );
  }

}
