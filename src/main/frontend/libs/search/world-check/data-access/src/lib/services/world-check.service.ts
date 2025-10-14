import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { WorldCheckCreateContext, WorldCheckEntity, WorldCheckResolveContext } from '../+state/world-check.models';
import { HttpParams } from '@angular/common/http';
import { of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class WorldCheckService {
  constructor(private apiService: RegistryApiService) {}

  getPaginatedWorldCheck(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<WorldCheckEntity>>(
      `/api/wc/getall`,
      httpParams
    );
  }

  getPaginatedWorldCheckOngoing(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<WorldCheckEntity>>(
      `/api/wc/ongoing-screening/getall`,
      httpParams
    );
  }

  createWorldCheck(worldCheckDetails: WorldCheckCreateContext) {
    return this.apiService.post<WorldCheckEntity>(`/api/wc/create/case`, worldCheckDetails);
  }

  createWorldCheckCorporate(worldCheckDetails: WorldCheckCreateContext) {
    return this.apiService.post<WorldCheckEntity>(`/api/wc/create/corporate`, worldCheckDetails);
  }

  activateOngoingScreening(caseSystemId: string | number) {
    return this.apiService.put<WorldCheckEntity>(`/api/wc/ongoing-screening/${caseSystemId}`);
  }

  disableOngoingScreening(caseSystemId: string | number) {
    return this.apiService.delete(`/api/wc/ongoing-screening/${caseSystemId}`);
  }
  

  updateWorldCheck(worldCheckDetails: WorldCheckResolveContext) {
    return this.apiService.post<WorldCheckEntity>(
      `/api/wc/resolve/case`,
      worldCheckDetails
    );
  }


  getWorldCheckById(worldCheckId: string | number) {
    return this.apiService.post<WorldCheckEntity>(`/api/wc/getbyId`,worldCheckId);
    // return of(
    //   {"createdBy":"sitholeb","lastModifiedBy":"sitholeb","lastModifiedDate":"2022-02-07 11:30:49","createdDate":"2022-02-07 11:30:49","version":0,"caseSystemId":"5jb8b0gyyoj81ge8kdshq12hn","caseId":"5jb8b0gyyoj81ge8kdshq12hm","fullName":"Kudakwashe Tagwirei","entityType":"INDIVIDUAL","ongoingScreening":false,"wcResult":[{"resultId":"5jb8a2xg1ti21ge8kdyetgayx","categories":"[\"Sanctions\",\"Sanctions\",\"Sanctions\",\"Sanctions\",\"Sanctions\",\"Sanctions\",\"Special Interest Categories\"]","category":"INDIVIDUAL","countryLinks":null,"creationDate":"2022-02-07T09:31:08.282Z","gender":"MALE","matchScore":100.0,"matchStrength":"EXACT","matchedNameType":"AKA","matchedTerm":"TAGWIREI,Kudakwashe","modificationDate":"2022-02-07T09:31:08.282Z","primaryName":"Kudakwashe Regimond TAGWIREI","providerType":"WATCHLIST","referenceId":"e_tr_wci_5948939","sources":"[\"b_trwc_UKSANC\",\"b_trwc_407\",\"b_trwc_151\",\"b_trwc_141\",\"b_trwc_386\",\"b_trwc_312\",\"b_trwc_SIC-PENDING\"]","submittedTerm":"Kudakwashe Tagwirei","resolution":"UNRESOLVED","remark":null,"status":null,"risk":null,"reason":null}]}
    //   )
  }

  getAllWorldCheck() {
    return this.apiService.get<WorldCheckEntity[]>(`/api/wc/getall`);
  }

  getAllWorldCheckOngoing() {
    return this.apiService.get<WorldCheckEntity[]>(`/api/wc/ongoing-screening/getall`);
  }
}
