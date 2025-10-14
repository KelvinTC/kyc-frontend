import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  PROPERTY_OWNERSHIPS_FEATURE_KEY,
  State,
  propertyOwnershipsAdapter,
} from './property-ownerships.reducer';

// Lookup the 'PropertyOwnerships' feature state managed by NgRx
export const getPropertyOwnershipsState = createFeatureSelector<State>(
  PROPERTY_OWNERSHIPS_FEATURE_KEY
);

const { selectAll, selectEntities } = propertyOwnershipsAdapter.getSelectors();

export const getPropertyOwnershipsLoaded = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.loaded
);

export const getPropertyOwnershipsError = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.error
);

export const getAllPropertyOwnerships = createSelector(
  getPropertyOwnershipsState,
  (state: State) => selectAll(state)
);

export const getPropertyOwnershipsEntities = createSelector(
  getPropertyOwnershipsState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getPropertyOwnershipsEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getPropertyOwnershipsState,
  (state: State) => state.btnState
);
