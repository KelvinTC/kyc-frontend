import { createAction, props } from '@ngrx/store';
import { GroupPermissionsEntity } from './group-permissions.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const loadPaginatedGroupPermissions = createAction(
  '[GroupPermissions] Load Paginated Group Permissions',
  props<{ groupId: string | number; state: ClrDatagridStateInterface }>()
);

export const loadPaginatedGroupPermissionsSuccess = createAction(
  '[GroupPermissions] Load Paginated Group Permissions Success',
  (
    groupPermissions: GroupPermissionsEntity[],
    total: number,
    currentPage: number
  ) => ({ groupPermissions, total, currentPage })
);

export const loadPaginatedGroupPermissionsFailure = createAction(
  '[GroupPermissions] Load Paginated Group Permissions Failure',
  props<{ error: any }>()
);

export const loadAllGroupPermissions = createAction(
  '[GroupPermissions] Load All Group Permissions',
  (groupId: string | number) => ({ groupId })
);

export const loadAllGroupPermissionsSuccess = createAction(
  '[GroupPermissions] Load All Group Permissions Success',
  (groupPermissions: GroupPermissionsEntity[]) => ({
    groupPermissions,
  })
);

export const loadAllGroupPermissionsFailure = createAction(
  '[GroupPermissions] Load All Group Permissions Failure',
  props<{ error: any }>()
);

export const createGroupPermissions = createAction(
  '[GroupPermissions] Create Group Permissions',
  (groupId: string, permissionIds: number[]) => ({
    groupId,
    permissionIds,
  })
);

export const createGroupPermissionsSuccess = createAction(
  '[GroupPermissions] Create Group Permissions Success',
  (groupPermissions: GroupPermissionsEntity[]) => ({
    groupPermissions,
  })
);

export const createGroupPermissionsFailure = createAction(
  '[GroupPermissions] Create Group Permissions Failure',
  props<{ error: any }>()
);

export const deleteGroupPermissions = createAction(
  '[GroupPermissions] Delete Group Permissions',
  (groupPermissionIds: number[]) => ({
    groupPermissionIds,
  })
);

export const deleteGroupPermissionsSuccess = createAction(
  '[GroupPermissions] Delete Group Permissions Success',
  (groupPermissionIds: number[]) => ({
    groupPermissionIds,
  })
);

export const deleteGroupPermissionsFailure = createAction(
  '[GroupPermissions] Delete Group Permissions Failure',
  props<{ error: any }>()
);

export const loadAdminUnassignedGroupPermissions = createAction(
  '[GroupPermissions] Load Admin Unassigned Group Permissions',
  (groupId: string) => ({ groupId })
);

export const loadAdminUnassignedGroupPermissionsSuccess = createAction(
  '[GroupPermissions] Load Admin Unassigned Group Permissions Success',
  (groupPermissions: GroupPermissionsEntity[]) => ({
    groupPermissions,
  })
);

export const loadAdminUnassignedGroupPermissionsFailure = createAction(
  '[GroupPermissions] Load Admin Unassigned Group Permissions Failure',
  props<{ error: any }>()
);

export const loadClientUnassignedGroupPermissions = createAction(
  '[GroupPermissions] Load Client Unassigned Group Permissions',
  (groupId: string) => ({ groupId })
);

export const loadClientUnassignedGroupPermissionsSuccess = createAction(
  '[GroupPermissions] Load Client Unassigned Group Permissions Success',
  (groupPermissions: GroupPermissionsEntity[]) => ({
    groupPermissions,
  })
);

export const loadClientUnassignedGroupPermissionsFailure = createAction(
  '[GroupPermissions] Load Client Unassigned Group Permissions Failure',
  props<{ error: any }>()
);

export const loadFiUnassignedGroupPermissions = createAction(
  '[GroupPermissions] Load Fi Unassigned Group Permissions',
  (groupId: string) => ({ groupId })
);

export const loadFiUnassignedGroupPermissionsSuccess = createAction(
  '[GroupPermissions] Load Fi Unassigned Group Permissions Success',
  (groupPermissions: GroupPermissionsEntity[]) => ({
    groupPermissions,
  })
);

export const loadFiUnassignedGroupPermissionsFailure = createAction(
  '[GroupPermissions] Load Fi Unassigned Group Permissions Failure',
  props<{ error: any }>()
);
