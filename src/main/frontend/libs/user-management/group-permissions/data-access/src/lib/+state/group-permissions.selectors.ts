import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  GROUPPERMISSIONS_FEATURE_KEY,
  State,
  GroupPermissionsPartialState,
  groupPermissionsAdapter,
} from './group-permissions.reducer';

export const getGroupPermissionsState = createFeatureSelector<
  GroupPermissionsPartialState,
  State
>(GROUPPERMISSIONS_FEATURE_KEY);

const { selectAll, selectEntities } = groupPermissionsAdapter.getSelectors();

export const getGroupPermissionsLoaded = createSelector(
  getGroupPermissionsState,
  (state: State) => state.loaded
);

export const getGroupPermissionsError = createSelector(
  getGroupPermissionsState,
  (state: State) => state.error
);

export const getAllGroupPermissions = createSelector(
  getGroupPermissionsState,
  (state: State) => selectAll(state)
);

export const getGroupPermissionsEntities = createSelector(
  getGroupPermissionsState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getGroupPermissionsState,
  (state: State) => state.selectedId
);

export const getSelected = (groupPermissionId: string | number) =>
  createSelector(
    getGroupPermissionsEntities,
    (entities) => entities[groupPermissionId]
  );

export const getTotalGroupPermissions = createSelector(
  getGroupPermissionsState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getGroupPermissionsState,
  (state: State) => state.currentPage
);

export const getGroupPermissionsLoadingState = createSelector(
  getGroupPermissionsState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getGroupPermissionsState,
  (state: State) => state.btnState
);

export const getUnassignedPermissionsState = createSelector(
  getGroupPermissionsState,
  (state: State) => state.unassignedGroupPermissions
);
