import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { ArticleSummary, FullArticle, MediaCheckEntity, Result } from '../+state/media-check.models';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MediaCheckService {
  constructor(private apiService: RegistryApiService) {}

  getPaginatedMediaCheck(caseSystemId: string | number, filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<MediaCheckEntity>>(
      `/api/wc/media-check/results/${caseSystemId}`,
      httpParams
    );
  }

  getAllMediaCheck(caseSystemId: string | number) {
    return this.apiService.get<MediaCheckEntity>(`/api/wc/media-check/results/${caseSystemId}`);
  }

  getMediaCheckById(caseSystemId: string | number, articleId: string | number) {
    console.log('Post Body: ',)
    return this.apiService.post<FullArticle>(`/api/wc/media-check/contents`,{
      "systemCaseId": caseSystemId,
      "articleId": articleId
    });

  }
}
