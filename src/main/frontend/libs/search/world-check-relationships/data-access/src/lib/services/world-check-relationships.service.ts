import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { WorldCheckRelationshipsEntity } from '../+state/world-check-relationships.models';
import { HttpParams } from '@angular/common/http';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WorldCheckRelationshipsService {

  constructor(private apiService: RegistryApiService) {}

  getPaginatedWorldCheckCaseRelationships(referenceId: string | number, filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<WorldCheckRelationshipsEntity>>(
      `/api/wc/connections/${referenceId}`,
      httpParams
    );
  }

  getAllWorldCheckCaseRelationships(referenceId: string | number) {
    return this.apiService.get<WorldCheckRelationshipsEntity[]>(`/api/wc/connections/${referenceId}`);
  }

  getWorldCheckProfile(referenceId: string | number) {
    return this.apiService.get<WorldCheckRelationshipsEntity>(`/api/wc/connections/${referenceId}`);

  }
}
