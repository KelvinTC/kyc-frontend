import { createAction, props } from '@ngrx/store';
import { FcbEntity } from './fcb.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedFcb = createAction(
  '[Registry/Fcb] Get Paginated Fcb',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedFcbSuccess = createAction(
  '[Registry/Fcb] Get Paginated Fcb Success',
  props<{ fcb: FcbEntity[]; total: number; page: number }>()
);

export const getPaginatedFcbFailure = createAction(
  '[Registry/Fcb] Get Paginated Fcb Failure',
  props<{ error: Error }>()
);

export const getAllFcb = createAction(
  '[Registry/Fcb] Get All Fcb'
);

export const getAllFcbSuccess = createAction(
  '[Registry/Fcb] Get All Fcb Success',
  props<{ fcb: FcbEntity[] }>()
);

export const getAllFcbFailure = createAction(
  '[Registry/Fcb] Get All Fcb Failure',
  props<{ error: Error }>()
);


export const createFcb = createAction(
  '[Registry/Fcb] Create Fcb',
  props<{ fcbDetails: FcbEntity }>()
);

export const createFcbSuccess = createAction(
  '[Registry/Fcb] Create Fcb Success',
  props<{ fcbDetails: FcbEntity }>()
);

export const createFcbFailure = createAction(
  '[Registry/Fcb] Create Fcb Failure',
  props<{ error: Error }>()
);

export const updateFcb = createAction(
  '[Registry/Fcb] Update Fcb',
  props<{ fcbId: string | number; fcbDetails: FcbEntity }>()
);

export const updateFcbSuccess = createAction(
  '[Registry/Fcb] Update Fcb Success',
  props<{ fcbDetails: FcbEntity }>()
);

export const updateFcbFailure = createAction(
  '[Registry/Fcb] Update Fcb Failure',
  props<{ error: Error }>()
);

export const getFcbById = createAction(
  '[Registry/Fcb] Get Fcb By Id',
  props<{ fcbId: string | number }>()
);

export const getFcbByIdSuccess = createAction(
  '[Registry/Fcb] Get Fcb By Id Success',
  props<{ fcbDetails: FcbEntity }>()
);

export const getFcbByIdFailure = createAction(
  '[Registry/Fcb] Get Fcb By Id Failure',
  props<{ error: Error }>()
);

