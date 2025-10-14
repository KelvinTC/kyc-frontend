import { createAction, props } from '@ngrx/store';
import { SearchPurposesEntity } from './search-purposes.models';

export const init = createAction(
  '[SearchPurposes Page] Init'
  );

export const loadSearchPurposesSuccess = createAction(
  '[SearchPurposes/API] Load EmployerIndustries Success',
  props<{ entityDetails: SearchPurposesEntity[] }>()
);

export const loadSearchPurposesFailure = createAction(
  '[SearchPurposes/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[SearchPurposes/API] Create Entity',
  props<{ entityDetails: SearchPurposesEntity }>()
  );

export const createEntitySuccess = createAction(
  '[SearchPurposes/API] Create Entity Success',
  props<{ entityDetails: SearchPurposesEntity }>()
);

export const createEntityFailure = createAction(
  '[SearchPurposes/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[SearchPurposes/API] Update Entity',
  props<{ entityDetails: SearchPurposesEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[SearchPurposes/API] Update Entity Success',
  props<{ entityDetails: SearchPurposesEntity }>()
);

export const updateEntityFailure = createAction(
  '[SearchPurposes/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[SearchPurposes/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[SearchPurposes/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[SearchPurposes/API] Delete Entity Failure',
  props<{ error: any }>()
);