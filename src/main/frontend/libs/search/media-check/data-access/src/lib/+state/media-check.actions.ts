import { createAction, props } from '@ngrx/store';
import { ArticleSummary, FullArticle, MediaCheckEntity, Result } from './media-check.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedMediaCheck = createAction(
  '[MediaCheck/API] Get Paginated Media Check',
  props<{ caseSystemId: string | number; state: ClrDatagridStateInterface }>()
);

export const getPaginatedMediaCheckSuccess = createAction(
  '[MediaCheck/API] Get Paginated Media Check Success',
  props<{ mediaCheck: MediaCheckEntity[]; total: number; page: number }>()
);

export const getPaginatedMediaCheckFailure = createAction(
  '[MediaCheck/API] Get Paginated Media Check Failure',
  props<{ error: Error }>()
);


export const getAllMediaCheck = createAction(
  '[MediaCheck/API] Get All Media Check',
  props<{ caseSystemId: string | number }>()
);

export const getAllMediaCheckSuccess = createAction(
  '[MediaCheck/API] Get All Media Check Success',
  props<{ mediaCheck: MediaCheckEntity }>()
);

export const getAllMediaCheckFailure = createAction(
  '[MediaCheck/API] Get All Media Check Failure',
  props<{ error: Error }>()
);

export const getMediaCheckById = createAction(
  '[MediaCheck/API] Get Media Check By Id',
  props<{ caseSystemId: string | number; articleId: string | number }>()
);

export const getMediaCheckByIdSuccess = createAction(
  '[MediaCheck/API] Get Media Check By Id Success',
  props<{ mediaCheckDetails: FullArticle }>()
);

export const getMediaCheckByIdFailure = createAction(
  '[MediaCheck/API] Get Media Check By Id Failure',
  props<{ error: Error }>()
);
