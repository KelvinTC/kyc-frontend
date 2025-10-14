import { createAction, props } from '@ngrx/store';
import { MaritalStatusesEntity } from './marital-statuses.models';

export const init = createAction('[MaritalStatuses Page] Init');

export const loadMaritalStatusesSuccess = createAction(
  '[MaritalStatuses/API] Load MaritalStatuses Success',
  props<{ maritalStatuses: MaritalStatusesEntity[] }>()
);

export const loadMaritalStatusesFailure = createAction(
  '[MaritalStatuses/API] Load MaritalStatuses Failure',
  props<{ error: any }>()
);
