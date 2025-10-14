import { ClrDatagridStateInterface } from '@clr/angular';
import { createAction, props } from '@ngrx/store';
import { WorldCheckRelationshipsEntity } from './world-check-relationships.models';

export const getPaginatedWorldCheckCaseRelationships = createAction(
  '[WorldCheckRelationships/API] Get Paginated World Check Case Relationships',
  props<{ referenceId: string | number; state: ClrDatagridStateInterface }>()
);

export const getPaginatedWorldCheckCaseRelationshipsSuccess = createAction(
  '[WorldCheckRelationships/API] Get Paginated World Check Case Relationships Success',
  props<{ worldCheckCaseRelationships: WorldCheckRelationshipsEntity[]; total: number; page: number }>()
);

export const getPaginatedWorldCheckCaseRelationshipsFailure = createAction(
  '[WorldCheckRelationships/API] Get Paginated World Check Case Relationships Failure',
  props<{ error: Error }>()
);

export const getAllWorldCheckCaseRelationships = createAction(
  '[WorldCheckRelationships/API] Get All World Check Case Relationships',
  props<{ referenceId: string | number }>()
);

export const getAllWorldCheckCaseRelationshipsSuccess = createAction(
  '[WorldCheckRelationships/API] Get All World Check Case Relationships Success',
  props<{ worldCheckCaseRelationships: WorldCheckRelationshipsEntity[] }>()
);

export const getAllWorldCheckCaseRelationshipsFailure = createAction(
  '[WorldCheckRelationships/API] Get All World Check Case Relationships Failure',
  props<{ error: Error }>()
);

export const getWorldCheckProfile = createAction(
  '[WorldCheckRelationships/API] Get World Check Profile',
  props<{ referenceId: string | number }>()
);

export const getWorldCheckProfileSuccess = createAction(
  '[WorldCheckRelationships/API] Get World Check Profile Success',
  props<{ worldCheckProfileDetails: any }>()
);

export const getWorldCheckProfileFailure = createAction(
  '[WorldCheckRelationships/API] Get World Check Profile Failure',
  props<{ error: Error }>()
);
