import { Injectable } from '@angular/core';
import { RegistryApiService } from '@kyc/shared/data-access';
import { SearchPurposesEntity } from '../..';

@Injectable({
  providedIn: 'root'
})
export class SearchPurposesService {
  constructor(private apiService: RegistryApiService) {}

  getAllEntities(){
    return this.apiService.get<SearchPurposesEntity[]>(
      `/api/fcb/search-purpose`
    );
  }

  updateEntity(entityDetails: SearchPurposesEntity){
    return this.apiService.put<SearchPurposesEntity>(
      `/api/fcb/search-purpose`,
      entityDetails
    );
  }

  createEntity(entityDetails: SearchPurposesEntity) {
    return this.apiService.post<SearchPurposesEntity>(
      `/api/fcb/search-purpose`, entityDetails);
  }

  
  deleteEntity(entityId: string | number) {
    return this.apiService.delete(
      `/api/fcb/search-purpose/${entityId}`
    );
  }

}
