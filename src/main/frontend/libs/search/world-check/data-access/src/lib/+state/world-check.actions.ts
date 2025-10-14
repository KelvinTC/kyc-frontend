import { createAction, props } from '@ngrx/store';
import { WorldCheckCreateContext, WorldCheckEntity, WorldCheckResolveContext } from './world-check.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedWorldCheck = createAction(
  '[WorldCheck/API] Get Paginated World Check',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedWorldCheckSuccess = createAction(
  '[WorldCheck/API] Get Paginated World Check Success',
  props<{ worldCheck: WorldCheckEntity[]; total: number; page: number }>()
);

export const getPaginatedWorldCheckFailure = createAction(
  '[WorldCheck/API] Get Paginated World Check Failure',
  props<{ error: Error }>()
);

export const getPaginatedWorldCheckOngoing = createAction(
  '[WorldCheck/API] Get Paginated World Check Ongoing',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedWorldCheckOngoingSuccess = createAction(
  '[WorldCheck/API] Get Paginated World Check Ongoing Success',
  props<{ worldCheck: WorldCheckEntity[]; total: number; page: number }>()
);

export const getPaginatedWorldCheckOngoingFailure = createAction(
  '[WorldCheck/API] Get Paginated World Check Ongoing Failure',
  props<{ error: Error }>()
);

export const getAllWorldCheck = createAction(
  '[WorldCheck/API] Get All World Check'
);

export const getAllWorldCheckSuccess = createAction(
  '[WorldCheck/API] Get All World Check Success',
  props<{ worldCheck: WorldCheckEntity[] }>()
);

export const getAllWorldCheckFailure = createAction(
  '[WorldCheck/API] Get All World Check Failure',
  props<{ error: Error }>()
);

export const getAllWorldCheckOngoing = createAction(
  '[WorldCheck/API] Get All World Check Ongoing'
);

export const getAllWorldCheckOngoingSuccess = createAction(
  '[WorldCheck/API] Get All World Check Ongoing Success',
  props<{ worldCheck: WorldCheckEntity[] }>()
);

export const getAllWorldCheckOngoingFailure = createAction(
  '[WorldCheck/API] Get All World Check Ongoing Failure',
  props<{ error: Error }>()
);


export const createWorldCheck = createAction(
  '[WorldCheck/API] Create World Check',
  props<{ worldCheckDetails: WorldCheckCreateContext }>()
);

export const createWorldCheckuccess = createAction(
  '[WorldCheck/API] Create World Check Success',
  props<{ worldCheckDetails: WorldCheckEntity }>()
);

export const createWorldCheckFailure = createAction(
  '[WorldCheck/API] Create World Check Failure',
  props<{ error: Error }>()
);

export const createWorldCheckCorporate = createAction(
  '[WorldCheck/API] Create World Check Corporate',
  props<{ worldCheckDetails: WorldCheckCreateContext }>()
);

export const createWorldCheckCorporateSuccess = createAction(
  '[WorldCheck/API] Create World Check Corporate Success',
  props<{ worldCheckDetails: WorldCheckEntity }>()
);

export const createWorldCheckCorporateFailure = createAction(
  '[WorldCheck/API] Create World Check Corporate Failure',
  props<{ error: Error }>()
);

export const updateWorldCheck = createAction(
  '[WorldCheck/API] Update World Check',
  props<{ worldCheckDetails: WorldCheckResolveContext }>()
);

export const updateWorldCheckuccess = createAction(
  '[WorldCheck/API] Update World Check Success',
  props<{ worldCheckDetails: WorldCheckEntity }>()
);

export const updateWorldCheckFailure = createAction(
  '[WorldCheck/API] Update World Check Failure',
  props<{ error: Error }>()
);

export const getWorldCheckById = createAction(
  '[WorldCheck/API] Get World Check By Id',
  props<{ worldCheckId: string | number }>()
);

export const getWorldCheckByIdSuccess = createAction(
  '[WorldCheck/API] Get World Check By Id Success',
  props<{ worldCheckDetails: WorldCheckEntity }>()
);

export const getWorldCheckByIdFailure = createAction(
  '[WorldCheck/API] Get World Check By Id Failure',
  props<{ error: Error }>()
);

export const activateOngoingScreening = createAction(
  '[WorldCheck/API] Activate Ongoing Screening',
  props<{ caseSystemId: string | number }>()
);

export const activateOngoingScreeningSuccess = createAction(
  '[WorldCheck/API] Activate Ongoing Screening Success',
  props<{ worldCheckDetails: WorldCheckEntity }>()
);

export const activateOngoingScreeningFailure = createAction(
  '[WorldCheck/API] Activate Ongoing Screening Failure',
  props<{ error: Error }>()
);

export const disableOngoingScreening = createAction(
  '[WorldCheck/API] Disable Ongoing Screening',
  props<{ caseSystemId: string | number }>()
);

export const disableOngoingScreeningSuccess = createAction(
  '[WorldCheck/API] Disable Ongoing Screening Success'
);

export const disableOngoingScreeningFailure = createAction(
  '[WorldCheck/API] Disable Ongoing Screening Failure',
  props<{ error: Error }>()
);