import { createAction, props } from '@ngrx/store';
import { OccupationClassesEntity } from './occupation-classes.models';

export const init = createAction(
  '[OccupationClasses Page] Init'
  );

export const loadOccupationClassesSuccess = createAction(
  '[OccupationClasses/API] Load EmployerIndustries Success',
  props<{ entityDetails: OccupationClassesEntity[] }>()
);

export const loadOccupationClassesFailure = createAction(
  '[OccupationClasses/API] Load EmployerIndustries Failure',
  props<{ error: any }>()
);

export const createEntity = createAction(
  '[OccupationClasses/API] Create Entity',
  props<{ entityDetails: OccupationClassesEntity }>()
  );

export const createEntitySuccess = createAction(
  '[OccupationClasses/API] Create Entity Success',
  props<{ entityDetails: OccupationClassesEntity }>()
);

export const createEntityFailure = createAction(
  '[OccupationClasses/API] Create Entity Failure',
  props<{ error: any }>()
);

export const updateEntity = createAction(
  '[OccupationClasses/API] Update Entity',
  props<{ entityDetails: OccupationClassesEntity }>()
  );

export const updateEntitySuccess = createAction(
  '[OccupationClasses/API] Update Entity Success',
  props<{ entityDetails: OccupationClassesEntity }>()
);

export const updateEntityFailure = createAction(
  '[OccupationClasses/API] Update Entity Failure',
  props<{ error: any }>()
);

export const deleteEntity = createAction(
  '[OccupationClasses/API] Delete Entity',
  props<{ entityId: string | number }>()
  );

export const deleteEntitySuccess = createAction(
  '[OccupationClasses/API] Delete Entity Success'
);

export const deleteEntityFailure = createAction(
  '[OccupationClasses/API] Delete Entity Failure',
  props<{ error: any }>()
);