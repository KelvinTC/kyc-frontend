import { createAction, props } from '@ngrx/store';
import { NationalitiesEntity } from './nationalities.models';

export const init = createAction(
  '[Nationalities Page] Init'
  );

export const loadNationalitiesSuccess = createAction(
  '[Nationalities/API] Load EmployerIndustries Success',
  props<{ entityDetails: NationalitiesEntity[] }>()
);

export const loadNationalitiesFailure = createAction(
  '[Nationalities/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[Nationalities/API] Create Entity',
  props<{ entityDetails: NationalitiesEntity }>()
  );

export const createEntitySuccess = createAction(
  '[Nationalities/API] Create Entity Success',
  props<{ entityDetails: NationalitiesEntity }>()
);

export const createEntityFailure = createAction(
  '[Nationalities/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[Nationalities/API] Update Entity',
  props<{ entityDetails: NationalitiesEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[Nationalities/API] Update Entity Success',
  props<{ entityDetails: NationalitiesEntity }>()
);

export const updateEntityFailure = createAction(
  '[Nationalities/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[Nationalities/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[Nationalities/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[Nationalities/API] Delete Entity Failure',
  props<{ error: any }>()
);