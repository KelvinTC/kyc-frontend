import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  PROPERTY_DENSITIES_FEATURE_KEY,
  State,
  propertyDensitiesAdapter,
} from './property-densities.reducer';

// Lookup the 'PropertyDensities' feature state managed by NgRx
export const getPropertyDensitiesState = createFeatureSelector<State>(
  PROPERTY_DENSITIES_FEATURE_KEY
);

const { selectAll, selectEntities } = propertyDensitiesAdapter.getSelectors();

export const getPropertyDensitiesLoaded = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.loaded
);

export const getPropertyDensitiesError = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.error
);

export const getAllPropertyDensities = createSelector(
  getPropertyDensitiesState,
  (state: State) => selectAll(state)
);

export const getPropertyDensitiesEntities = createSelector(
  getPropertyDensitiesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getPropertyDensitiesEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getPropertyDensitiesState,
  (state: State) => state.btnState
);
