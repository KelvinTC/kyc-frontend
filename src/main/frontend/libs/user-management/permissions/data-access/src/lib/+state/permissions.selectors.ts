import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  PERMISSIONS_FEATURE_KEY,
  State,
  PermissionsPartialState,
  permissionsAdapter,
} from './permissions.reducer';

export const getPermissionsState = createFeatureSelector<
  PermissionsPartialState,
  State
>(PERMISSIONS_FEATURE_KEY);

const { selectAll, selectEntities } = permissionsAdapter.getSelectors();

export const getPermissionsLoaded = createSelector(
  getPermissionsState,
  (state: State) => state.loaded
);

export const getPermissionsError = createSelector(
  getPermissionsState,
  (state: State) => state.error
);

export const getAllPermissions = createSelector(
  getPermissionsState,
  (state: State) => selectAll(state)
);

export const getPermissionsEntities = createSelector(
  getPermissionsState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getPermissionsState,
  (state: State) => state.selectedId
);

export const getSelected = (permissionId: string | number) =>
  createSelector(getPermissionsEntities, (entities) => entities[permissionId]);

export const getSelectedPermission = createSelector(
  getPermissionsState,
  (state: State) => state.selectedPermission
);

export const getTotalPermissions = createSelector(
  getPermissionsState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getPermissionsState,
  (state: State) => state.currentPage
);

export const getPermissionsLoadingState = createSelector(
  getPermissionsState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getPermissionsState,
  (state: State) => state.btnState
);
