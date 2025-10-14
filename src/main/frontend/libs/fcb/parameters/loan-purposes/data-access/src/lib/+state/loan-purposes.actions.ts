import { createAction, props } from '@ngrx/store';
import { LoanPurposesEntity } from './loan-purposes.models';

export const init = createAction(
  '[LoanPurposes Page] Init'
  );

export const loadLoanPurposesSuccess = createAction(
  '[LoanPurposes/API] Load EmployerIndustries Success',
  props<{ entityDetails: LoanPurposesEntity[] }>()
);

export const loadLoanPurposesFailure = createAction(
  '[LoanPurposes/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[LoanPurposes/API] Create Entity',
  props<{ entityDetails: LoanPurposesEntity }>()
  );

export const createEntitySuccess = createAction(
  '[LoanPurposes/API] Create Entity Success',
  props<{ entityDetails: LoanPurposesEntity }>()
);

export const createEntityFailure = createAction(
  '[LoanPurposes/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[LoanPurposes/API] Update Entity',
  props<{ entityDetails: LoanPurposesEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[LoanPurposes/API] Update Entity Success',
  props<{ entityDetails: LoanPurposesEntity }>()
);

export const updateEntityFailure = createAction(
  '[LoanPurposes/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[LoanPurposes/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[LoanPurposes/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[LoanPurposes/API] Delete Entity Failure',
  props<{ error: any }>()
);