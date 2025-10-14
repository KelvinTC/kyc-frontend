import { createAction, props } from '@ngrx/store';
import { UserPermissionsEntity } from './user-permissions.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const loadPaginatedUserPermissions = createAction(
  '[UserPermissions] Load Paginated User Permissions',
  props<{ userId: string | number; state: ClrDatagridStateInterface }>()
);

export const loadPaginatedUserPermissionsSuccess = createAction(
  '[UserPermissions] Load Paginated User Permissions Success',
  (
    userPermissions: UserPermissionsEntity[],
    total: number,
    currentPage: number
  ) => ({ userPermissions, total, currentPage })
);

export const loadPaginatedUserPermissionsFailure = createAction(
  '[UserPermissions] Load Paginated User Permissions Failure',
  props<{ error: any }>()
);

export const loadAllUserPermissions = createAction(
  '[UserPermissions] Load All User Permissions',
  (userId: string | number) => ({ userId })
);

export const loadAllUserPermissionsSuccess = createAction(
  '[UserPermissions] Load All User Permissions Success',
  (userPermissions: UserPermissionsEntity[]) => ({
    userPermissions,
  })
);

export const loadAllUserPermissionsFailure = createAction(
  '[UserPermissions] Load All User Permissions Failure',
  props<{ error: any }>()
);

export const createUserPermissions = createAction(
  '[UserPermissions] Create User Permissions',
  (userId: string, permissionIds: number[]) => ({
    userId,
    permissionIds,
  })
);

export const createUserPermissionsSuccess = createAction(
  '[UserPermissions] Create User Permissions Success',
  (userPermissions: UserPermissionsEntity[]) => ({
    userPermissions,
  })
);

export const createUserPermissionsFailure = createAction(
  '[UserPermissions] Create User Permissions Failure',
  props<{ error: any }>()
);

export const deleteUserPermissions = createAction(
  '[UserPermissions] Delete User Permissions',
  (userPermissionIds: number[]) => ({
    userPermissionIds,
  })
);

export const deleteUserPermissionsSuccess = createAction(
  '[UserPermissions] Delete User Permissions Success',
  (userPermissionIds: number[]) => ({
    userPermissionIds,
  })
);

export const deleteUserPermissionsFailure = createAction(
  '[UserPermissions] Delete User Permissions Failure',
  props<{ error: any }>()
);

export const loadAdminUnassignedUserPermissions = createAction(
  '[UserPermissions] Load Admin Unassigned User Permissions',
  (userId: string) => ({ userId })
);

export const loadAdminUnassignedUserPermissionsSuccess = createAction(
  '[UserPermissions] Load Admin Unassigned User Permissions Success',
  (userPermissions: UserPermissionsEntity[]) => ({
    userPermissions,
  })
);

export const loadAdminUnassignedUserPermissionsFailure = createAction(
  '[UserPermissions] Load Admin Unassigned User Permissions Failure',
  props<{ error: any }>()
);

export const loadClientUnassignedUserPermissions = createAction(
  '[UserPermissions] Load Client Unassigned User Permissions',
  (userId: string) => ({ userId })
);

export const loadClientUnassignedUserPermissionsSuccess = createAction(
  '[UserPermissions] Load Client Unassigned User Permissions Success',
  (userPermissions: UserPermissionsEntity[]) => ({
    userPermissions,
  })
);

export const loadClientUnassignedUserPermissionsFailure = createAction(
  '[UserPermissions] Load Client Unassigned User Permissions Failure',
  props<{ error: any }>()
);


