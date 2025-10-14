import { createReducer, on, Action } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';

import * as GroupPermissionsActions from './group-permissions.actions';
import { GroupPermissionsEntity } from './group-permissions.models';
import { ClrLoadingState } from '@clr/angular';

export const GROUPPERMISSIONS_FEATURE_KEY = 'groupPermissions';

export interface State extends EntityState<GroupPermissionsEntity> {
  selectedId?: string | number;
  loaded: boolean;
  error?: Error | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  unassignedGroupPermissions: GroupPermissionsEntity[];
}

export interface GroupPermissionsPartialState {
  readonly [GROUPPERMISSIONS_FEATURE_KEY]: State;
}

export const groupPermissionsAdapter: EntityAdapter<GroupPermissionsEntity> = createEntityAdapter<
  GroupPermissionsEntity
>();

export const initialState: State = groupPermissionsAdapter.getInitialState({
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  unassignedGroupPermissions: [],
});

const groupPermissionsReducer = createReducer(
  initialState,
  on(
    GroupPermissionsActions.loadAllGroupPermissions,
    GroupPermissionsActions.loadPaginatedGroupPermissions,
    (state) =>
      groupPermissionsAdapter.removeAll({
        ...state,
        loaded: false,
        error: null,
        loading: true,
      })
  ),

  on(
    GroupPermissionsActions.loadAdminUnassignedGroupPermissions,
    GroupPermissionsActions.loadClientUnassignedGroupPermissions,
    GroupPermissionsActions.loadFiUnassignedGroupPermissions,
    (state) => ({
      ...state,
      loaded: false,
      error: null,
      loading: true,
      unassignedGroupPermissions: [],
    })
  ),

  on(
    GroupPermissionsActions.createGroupPermissions,
    GroupPermissionsActions.deleteGroupPermissions,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      error: null,
      loaded: false,
    })
  ),

  on(GroupPermissionsActions.createGroupPermissionsSuccess, (state) => ({
    ...state,
    btnState: ClrLoadingState.SUCCESS,
    error: null,
    loaded: true,
  })),

  on(
    GroupPermissionsActions.deleteGroupPermissionsSuccess,
    (state, { groupPermissionIds }) =>
      groupPermissionsAdapter.removeMany(groupPermissionIds, {
        ...state,
        btnState: ClrLoadingState.SUCCESS,
        error: null,
        loaded: true,
      })
  ),

  on(
    GroupPermissionsActions.loadAdminUnassignedGroupPermissionsSuccess,
    GroupPermissionsActions.loadClientUnassignedGroupPermissionsSuccess,
    GroupPermissionsActions.loadFiUnassignedGroupPermissionsSuccess,

    (state, { groupPermissions }) => ({
      ...state,
      loading: false,
      error: null,
      loaded: true,
      unassignedGroupPermissions: groupPermissions,
    })
  ),

  on(
    GroupPermissionsActions.loadAllGroupPermissionsSuccess,
    (state, { groupPermissions }) =>
      groupPermissionsAdapter.setAll(groupPermissions, {
        ...state,
        loaded: true,
        loading: false,
      })
  ),

  on(
    GroupPermissionsActions.loadAllGroupPermissionsFailure,
    GroupPermissionsActions.loadPaginatedGroupPermissionsFailure,
    GroupPermissionsActions.createGroupPermissionsFailure,
    GroupPermissionsActions.deleteGroupPermissionsFailure,
    GroupPermissionsActions.loadAdminUnassignedGroupPermissionsFailure,
    GroupPermissionsActions.loadClientUnassignedGroupPermissionsFailure,
    GroupPermissionsActions.loadFiUnassignedGroupPermissionsFailure,
    (state, { error }) => ({
      ...state,
      error,
      btnState: ClrLoadingState.ERROR,
      loading: false,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return groupPermissionsReducer(state, action);
}
