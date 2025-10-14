import { createAction, props } from '@ngrx/store';
import { SalariesEntity } from './salaries.models';

export const init = createAction(
  '[Salaries Page] Init'
  );

export const loadSalariesSuccess = createAction(
  '[Salaries/API] Load EmployerIndustries Success',
  props<{ entityDetails: SalariesEntity[] }>()
);

export const loadSalariesFailure = createAction(
  '[Salaries/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[Salaries/API] Create Entity',
  props<{ entityDetails: SalariesEntity }>()
  );

export const createEntitySuccess = createAction(
  '[Salaries/API] Create Entity Success',
  props<{ entityDetails: SalariesEntity }>()
);

export const createEntityFailure = createAction(
  '[Salaries/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[Salaries/API] Update Entity',
  props<{ entityDetails: SalariesEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[Salaries/API] Update Entity Success',
  props<{ entityDetails: SalariesEntity }>()
);

export const updateEntityFailure = createAction(
  '[Salaries/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[Salaries/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[Salaries/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[Salaries/API] Delete Entity Failure',
  props<{ error: any }>()
);