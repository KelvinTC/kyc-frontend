import { createAction, props } from '@ngrx/store';
import { PropertyDensitiesEntity } from './property-densities.models';

export const init = createAction(
  '[PropertyDensities Page] Init'
  );

export const loadPropertyDensitiesSuccess = createAction(
  '[PropertyDensities/API] Load EmployerIndustries Success',
  props<{ entityDetails: PropertyDensitiesEntity[] }>()
);

export const loadPropertyDensitiesFailure = createAction(
  '[PropertyDensities/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[PropertyDensities/API] Create Entity',
  props<{ entityDetails: PropertyDensitiesEntity }>()
  );

export const createEntitySuccess = createAction(
  '[PropertyDensities/API] Create Entity Success',
  props<{ entityDetails: PropertyDensitiesEntity }>()
);

export const createEntityFailure = createAction(
  '[PropertyDensities/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[PropertyDensities/API] Update Entity',
  props<{ entityDetails: PropertyDensitiesEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[PropertyDensities/API] Update Entity Success',
  props<{ entityDetails: PropertyDensitiesEntity }>()
);

export const updateEntityFailure = createAction(
  '[PropertyDensities/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[PropertyDensities/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[PropertyDensities/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[PropertyDensities/API] Delete Entity Failure',
  props<{ error: any }>()
);