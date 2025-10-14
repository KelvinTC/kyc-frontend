import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { EmployerIndustriesEntity } from '../+state/employer-industries.models';

@Injectable({
  providedIn: 'root'
})
export class EmployerIndustriesService {

  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<EmployerIndustriesEntity[]>(
      `/api/fcb/employerIndustry`
    );
  }

  updateEntity(entityDetails: EmployerIndustriesEntity){
    return this.apiService.put<EmployerIndustriesEntity>(
      `/api/fcb/employerIndustry`,
      entityDetails
    );
  }

  createEntity(entityDetails: EmployerIndustriesEntity) {
    return this.apiService.post<EmployerIndustriesEntity>(
      `/api/fcb/employerIndustry`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/employerIndustry/${entityId}`
    );
  }


}
