import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  USERPERMISSIONS_FEATURE_KEY,
  State,
  UserPermissionsPartialState,
  userPermissionsAdapter,
} from './user-permissions.reducer';

export const getUserPermissionsState = createFeatureSelector<
  UserPermissionsPartialState,
  State
>(USERPERMISSIONS_FEATURE_KEY);

const { selectAll, selectEntities } = userPermissionsAdapter.getSelectors();

export const getUserPermissionsLoaded = createSelector(
  getUserPermissionsState,
  (state: State) => state.loaded
);

export const getUserPermissionsError = createSelector(
  getUserPermissionsState,
  (state: State) => state.error
);

export const getAllUserPermissions = createSelector(
  getUserPermissionsState,
  (state: State) => selectAll(state)
);

export const getUserPermissionsEntities = createSelector(
  getUserPermissionsState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getUserPermissionsState,
  (state: State) => state.selectedId
);

export const getSelected = (userPermissionId: string | number) =>
  createSelector(
    getUserPermissionsEntities,
    (entities) => entities[userPermissionId]
  );

export const getTotalUserPermissions = createSelector(
  getUserPermissionsState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getUserPermissionsState,
  (state: State) => state.currentPage
);

export const getUserPermissionsLoadingState = createSelector(
  getUserPermissionsState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getUserPermissionsState,
  (state: State) => state.btnState
);

export const getUnassignedPermissionsState = createSelector(
  getUserPermissionsState,
  (state: State) => state.unassignedUserPermissions
);
