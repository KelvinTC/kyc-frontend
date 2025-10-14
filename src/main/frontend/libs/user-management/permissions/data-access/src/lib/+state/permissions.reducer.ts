import { createReducer, on, Action } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';

import * as PermissionsActions from './permissions.actions';
import { PermissionsEntity } from './permissions.models';
import { ClrLoadingState } from '@clr/angular';

export const PERMISSIONS_FEATURE_KEY = 'permissions';

export interface State extends EntityState<PermissionsEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | null;
  selectedPermission: PermissionsEntity | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface PermissionsPartialState {
  readonly [PERMISSIONS_FEATURE_KEY]: State;
}

export const permissionsAdapter: EntityAdapter<PermissionsEntity> = createEntityAdapter<
  PermissionsEntity
>();

export const initialState: State = permissionsAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedPermission: null,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
});

const permissionsReducer = createReducer(
  initialState,
  on(
    PermissionsActions.getPaginatedPermissions,
    PermissionsActions.getAllPermissions,
    PermissionsActions.getAllClientAccessiblePermissions,
    (state) => ({
      ...state,
      loading: true,
    })
  ),


  on(
    PermissionsActions.getAllPermissionsSuccess,
    PermissionsActions.getAllClientAccessiblePermissionsSuccess,
    (state, { permissions }) =>
      permissionsAdapter.setAll(permissions, {
        ...state,
        loading: false,
        loaded: true,
      })
  ),

  on(
    PermissionsActions.getPaginatedPermissionsSuccess,
    (state, { permissions, total, page }) =>
      permissionsAdapter.setAll(permissions, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),

  on(
    PermissionsActions.getAllPermissionsFailure,
    PermissionsActions.getAllClientAccessiblePermissionsFailure,
    PermissionsActions.getPaginatedPermissionsFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      loaded: false,
      error: error,
    })
  ),

  on(PermissionsActions.updatePermission, (state) => ({
    ...state,
    btnState: ClrLoadingState.LOADING,
    loaded: false,
    error: null,
  })),

  on(
    PermissionsActions.updatePermissionSuccess,
    (state, { permissionDetails }) =>
      permissionsAdapter.setOne(permissionDetails, {
        ...state,
        loaded: true,
        btnState: ClrLoadingState.SUCCESS,
      })
  ),

  on(PermissionsActions.updatePermissionFailure, (state, { error }) => ({
    ...state,
    error: error,
    btnState: ClrLoadingState.ERROR,
  }))
);

export function reducer(state: State | undefined, action: Action) {
  return permissionsReducer(state, action);
}
