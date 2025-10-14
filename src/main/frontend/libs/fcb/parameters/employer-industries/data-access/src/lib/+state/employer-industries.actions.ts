import { createAction, props } from '@ngrx/store';
import { EmployerIndustriesEntity } from './employer-industries.models';

export const init = createAction(
  '[EmployerIndustries Page] Init'
  );

export const loadEmployerIndustriesSuccess = createAction(
  '[EmployerIndustries/API] Load EmployerIndustries Success',
  props<{ entityDetails: EmployerIndustriesEntity[] }>()
);

export const loadEmployerIndustriesFailure = createAction(
  '[EmployerIndustries/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[EmployerIndustries/API] Create Entity',
  props<{ entityDetails: EmployerIndustriesEntity }>()
  );

export const createEntitySuccess = createAction(
  '[EmployerIndustries/API] Create Entity Success',
  props<{ entityDetails: EmployerIndustriesEntity }>()
);

export const createEntityFailure = createAction(
  '[EmployerIndustries/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[EmployerIndustries/API] Update Entity',
  props<{ entityDetails: EmployerIndustriesEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[EmployerIndustries/API] Update Entity Success',
  props<{ entityDetails: EmployerIndustriesEntity }>()
);

export const updateEntityFailure = createAction(
  '[EmployerIndustries/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[EmployerIndustries/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[EmployerIndustries/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[EmployerIndustries/API] Delete Entity Failure',
  props<{ error: any }>()
);