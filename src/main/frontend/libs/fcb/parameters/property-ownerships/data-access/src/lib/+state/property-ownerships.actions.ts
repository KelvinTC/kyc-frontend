import { createAction, props } from '@ngrx/store';
import { PropertyOwnershipsEntity } from './property-ownerships.models';

export const init = createAction(
  '[PropertyOwnerships Page] Init'
  );

export const loadPropertyOwnershipsSuccess = createAction(
  '[PropertyOwnerships/API] Load EmployerIndustries Success',
  props<{ entityDetails: PropertyOwnershipsEntity[] }>()
);

export const loadPropertyOwnershipsFailure = createAction(
  '[PropertyOwnerships/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[PropertyOwnerships/API] Create Entity',
  props<{ entityDetails: PropertyOwnershipsEntity }>()
  );

export const createEntitySuccess = createAction(
  '[PropertyOwnerships/API] Create Entity Success',
  props<{ entityDetails: PropertyOwnershipsEntity }>()
);

export const createEntityFailure = createAction(
  '[PropertyOwnerships/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[PropertyOwnerships/API] Update Entity',
  props<{ entityDetails: PropertyOwnershipsEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[PropertyOwnerships/API] Update Entity Success',
  props<{ entityDetails: PropertyOwnershipsEntity }>()
);

export const updateEntityFailure = createAction(
  '[PropertyOwnerships/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[PropertyOwnerships/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[PropertyOwnerships/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[PropertyOwnerships/API] Delete Entity Failure',
  props<{ error: any }>()
);