import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  NATIONALITIES_FEATURE_KEY,
  State,
  nationalitiesAdapter,
} from './nationalities.reducer';

// Lookup the 'Nationalities' feature state managed by NgRx
export const getNationalitiesState = createFeatureSelector<State>(
  NATIONALITIES_FEATURE_KEY
);

const { selectAll, selectEntities } = nationalitiesAdapter.getSelectors();

export const getNationalitiesLoaded = createSelector(
  getNationalitiesState,
  (state: State) => state.loaded
);

export const getNationalitiesError = createSelector(
  getNationalitiesState,
  (state: State) => state.error
);

export const getAllNationalities = createSelector(
  getNationalitiesState,
  (state: State) => selectAll(state)
);

export const getNationalitiesEntities = createSelector(
  getNationalitiesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getNationalitiesState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getNationalitiesEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getNationalitiesState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getNationalitiesState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getNationalitiesState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getNationalitiesState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getNationalitiesState,
  (state: State) => state.btnState
);
