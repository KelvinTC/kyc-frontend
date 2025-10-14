import { createAction, props } from '@ngrx/store';
import { PermissionsEntity } from './permissions.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedPermissions = createAction(
  '[User Manager/Permissions] Get Paginated Permissions',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedPermissionsSuccess = createAction(
  '[User Manager/Permissions] Get Paginated Permissions Success',
  props<{ permissions: PermissionsEntity[]; total: number; page: number }>()
);

export const getPaginatedPermissionsFailure = createAction(
  '[User Manager/Permissions] Get Paginated Permissions Failure',
  props<{ error: Error }>()
);

export const getAllPermissions = createAction(
  '[User Manager/Permissions] Get All Permissions'
);

export const getAllPermissionsSuccess = createAction(
  '[User Manager/Permissions] Get All Permissions Success',
  props<{ permissions: PermissionsEntity[] }>()
);

export const getAllPermissionsFailure = createAction(
  '[User Manager/Permissions] Get All Permissions Failure',
  props<{ error: Error }>()
);

// export const getPermissionById = createAction(
//   '[User Manager/Permissions] Get Permission',
//   props<{ permissionId: string | number }>()
// );

// export const getPermissionByIdSuccess = createAction(
//   '[User Manager/Permissions] Get Permission Success',
//   props<{ permission: PermissionsEntity }>()
// );

// export const getPermissionByIdFailure = createAction(
//   '[User Manager/Permissions] Get Permission Failure',
//   props<{ error: any }>()
// );

export const updatePermission = createAction(
  '[User Manager/Permissions] Update Permission',
  (permissionId: string | number, permissionDetails: PermissionsEntity) => ({permissionId, permissionDetails })
);

export const updatePermissionSuccess = createAction(
  '[User Manager/Permissions] Update Permission Success',
  (permissionDetails: PermissionsEntity) => ({ permissionDetails })
);

export const updatePermissionFailure = createAction(
  '[User Manager/Permissions] Update Permission Failure',
  props<{ error: Error }>()
);

export const getAllClientAccessiblePermissions = createAction(
  '[User Manager/Permissions] Get All Client Permissions'
);

export const getAllClientAccessiblePermissionsSuccess = createAction(
  '[User Manager/Permissions] Get All Client Permissions Success',
  props<{ permissions: PermissionsEntity[] }>()
);

export const getAllClientAccessiblePermissionsFailure = createAction(
  '[User Manager/Permissions] Get All Client Permissions Failure',
  props<{ error: Error }>()
);



