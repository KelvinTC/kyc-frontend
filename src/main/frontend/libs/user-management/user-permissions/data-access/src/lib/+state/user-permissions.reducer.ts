import { createReducer, on, Action } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';

import * as UserPermissionsActions from './user-permissions.actions';
import { UserPermissionsEntity } from './user-permissions.models';
import { ClrLoadingState } from '@clr/angular';

export const USERPERMISSIONS_FEATURE_KEY = 'userPermissions';

export interface State extends EntityState<UserPermissionsEntity> {
  selectedId?: string | number;
  loaded: boolean;
  error?: Error | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  unassignedUserPermissions: UserPermissionsEntity[];
}

export interface UserPermissionsPartialState {
  readonly [USERPERMISSIONS_FEATURE_KEY]: State;
}

export const userPermissionsAdapter: EntityAdapter<UserPermissionsEntity> = createEntityAdapter<
  UserPermissionsEntity
>();

export const initialState: State = userPermissionsAdapter.getInitialState({
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  unassignedUserPermissions: [],
});

const userPermissionsReducer = createReducer(
  initialState,
  on(
    UserPermissionsActions.loadAllUserPermissions,
    UserPermissionsActions.loadPaginatedUserPermissions,
    (state) =>
      userPermissionsAdapter.removeAll({
        ...state,
        loaded: false,
        error: null,
        loading: true,
      })
  ),

  on(
    UserPermissionsActions.loadAdminUnassignedUserPermissions,
    UserPermissionsActions.loadClientUnassignedUserPermissions,
    (state) => ({
      ...state,
      loaded: false,
      error: null,
      loading: true,
      unassignedUserPermissions: [],
    })
  ),

  on(
    UserPermissionsActions.createUserPermissions,
    UserPermissionsActions.deleteUserPermissions,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      error: null,
      loaded: false,
    })
  ),

  on(
    UserPermissionsActions.createUserPermissionsSuccess,
    UserPermissionsActions.deleteUserPermissionsSuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      error: null,
      loaded: true,
    })
  ),

  on(
    UserPermissionsActions.deleteUserPermissionsSuccess,
    (state, { userPermissionIds }) =>
      userPermissionsAdapter.removeMany(userPermissionIds, {
        ...state,
        btnState: ClrLoadingState.SUCCESS,
        error: null,
        loaded: true,
      })
  ),

  on(
    UserPermissionsActions.loadAdminUnassignedUserPermissionsSuccess,
    UserPermissionsActions.loadClientUnassignedUserPermissionsSuccess,
    (state, { userPermissions }) => ({
      ...state,
      loading: false,
      error: null,
      loaded: true,
      unassignedUserPermissions: userPermissions,
    })
  ),

  on(
    UserPermissionsActions.loadAllUserPermissionsSuccess,
    (state, { userPermissions }) =>
      userPermissionsAdapter.setAll(userPermissions, {
        ...state,
        loaded: true,
        loading: false,
      })
  ),

  on(
    UserPermissionsActions.loadAllUserPermissionsFailure,
    UserPermissionsActions.loadPaginatedUserPermissionsFailure,
    UserPermissionsActions.createUserPermissionsFailure,
    UserPermissionsActions.deleteUserPermissionsFailure,
    UserPermissionsActions.loadAdminUnassignedUserPermissionsFailure,
    UserPermissionsActions.loadClientUnassignedUserPermissionsFailure,
    (state, { error }) => ({
      ...state,
      error,
      btnState: ClrLoadingState.ERROR,
      loading: false,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return userPermissionsReducer(state, action);
}
