import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { OccupationClassesEntity } from '../..';

@Injectable({
  providedIn: 'root'
})
export class OccupationClassesService {

  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<OccupationClassesEntity[]>(
      `/api/fcb/occupation`
    );
  }

  updateEntity(entityDetails: OccupationClassesEntity){
    return this.apiService.put<OccupationClassesEntity>(
      `/api/fcb/occupation`,
      entityDetails
    );
  }

  createEntity(entityDetails: OccupationClassesEntity) {
    return this.apiService.post<OccupationClassesEntity>(
      `/api/fcb/occupation`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/occupation/${entityId}`
    );
  }

}
