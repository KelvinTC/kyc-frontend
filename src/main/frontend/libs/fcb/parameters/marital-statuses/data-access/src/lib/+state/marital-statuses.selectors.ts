import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  MARITAL_STATUSES_FEATURE_KEY,
  State,
  maritalStatusesAdapter,
} from './marital-statuses.reducer';

// Lookup the 'MaritalStatuses' feature state managed by NgRx
export const getMaritalStatusesState = createFeatureSelector<State>(
  MARITAL_STATUSES_FEATURE_KEY
);

const { selectAll, selectEntities } = maritalStatusesAdapter.getSelectors();

export const getMaritalStatusesLoaded = createSelector(
  getMaritalStatusesState,
  (state: State) => state.loaded
);

export const getMaritalStatusesError = createSelector(
  getMaritalStatusesState,
  (state: State) => state.error
);

export const getAllMaritalStatuses = createSelector(
  getMaritalStatusesState,
  (state: State) => selectAll(state)
);

export const getMaritalStatusesEntities = createSelector(
  getMaritalStatusesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getMaritalStatusesState,
  (state: State) => state.selectedId
);

export const getSelected = createSelector(
  getMaritalStatusesEntities,
  getSelectedId,
  (entities, selectedId) => (selectedId ? entities[selectedId] : undefined)
);
