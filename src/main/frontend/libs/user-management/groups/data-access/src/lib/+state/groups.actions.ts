import { createAction, props } from '@ngrx/store';
import { GroupsEntity } from './groups.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedGroups = createAction(
  '[User Manager/Groups] Get Paginated Groups',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedGroupsSuccess = createAction(
  '[User Manager/Groups] Get Paginated Groups Success',
  props<{ groups: GroupsEntity[]; total: number; page: number }>()
);

export const getPaginatedGroupsFailure = createAction(
  '[User Manager/Groups] Get Paginated Groups Failure',
  props<{ error: Error }>()
);

export const getAllGroups = createAction(
  '[User Manager/Groups] Get All Groups'
);

export const getAllGroupsSuccess = createAction(
  '[User Manager/Groups] Get All Groups Success',
  props<{ groups: GroupsEntity[] }>()
);

export const getAllGroupsFailure = createAction(
  '[User Manager/Groups] Get All Groups Failure',
  props<{ error: Error }>()
);


export const createGroup = createAction(
  '[User Manager/Groups] Create Group',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const createGroupSuccess = createAction(
  '[User Manager/Groups] Create Group Success',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const createGroupFailure = createAction(
  '[User Manager/Groups] Create Group Failure',
  props<{ error: Error }>()
);

export const deleteGroup = createAction(
  '[User Manager/Groups] Delete Group',
  props<{ groupId: string | number }>()
);

export const deleteGroupSuccess = createAction(
  '[User Manager/Groups] Delete Group Success'
);

export const deleteGroupFailure = createAction(
  '[User Manager/Groups] Delete Group Failure',
  props<{ error: Error }>()
);

export const updateGroup = createAction(
  '[User Manager/Groups] Update Group',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const updateGroupSuccess = createAction(
  '[User Manager/Groups] Update Group Success',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const updateGroupFailure = createAction(
  '[User Manager/Groups] Update Group Failure',
  props<{ error: Error }>()
);

export const getPaginatedClientGroups = createAction(
  '[User Manager/Groups] Get Paginated Client Groups',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedClientGroupsSuccess = createAction(
  '[User Manager/Groups] Get Paginated Client Groups Success',
  props<{ groups: GroupsEntity[]; total: number; page: number }>()
);

export const getPaginatedClientGroupsFailure = createAction(
  '[User Manager/Groups] Get Paginated Client Groups Failure',
  props<{ error: Error }>()
);

export const getAllClientGroups = createAction(
  '[User Manager/Groups] Get All Client Groups'
);

export const getAllClientGroupsSuccess = createAction(
  '[User Manager/Groups] Get All Client Groups Success',
  props<{ groups: GroupsEntity[] }>()
);

export const getAllClientGroupsFailure = createAction(
  '[User Manager/Groups] Get All Client Groups Failure',
  props<{ error: Error }>()
);

export const createClientGroup = createAction(
  '[User Manager/Groups] Create Client Group',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const createClientGroupSuccess = createAction(
  '[User Manager/Groups] Create Client Group Success',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const createClientGroupFailure = createAction(
  '[User Manager/Groups] Create Client Group Failure',
  props<{ error: Error }>()
);

export const updateClientGroup = createAction(
  '[User Manager/Groups] Update Client Group',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const updateClientGroupSuccess = createAction(
  '[User Manager/Groups] Update Client Group Success',
  (groupDetails: GroupsEntity) => ({ groupDetails })
);

export const updateClientGroupFailure = createAction(
  '[User Manager/Groups] Update Client Group Failure',
  props<{ error: Error }>()
);

export const deleteClientGroup = createAction(
  '[User Manager/Groups] Delete Client Group',
  props<{ groupId: string | number }>()
);

export const deleteClientGroupSuccess = createAction(
  '[User Manager/Groups] Delete Client Group Success'
);

export const deleteClientGroupFailure = createAction(
  '[User Manager/Groups] Delete Client Group Failure',
  props<{ error: Error }>()
);