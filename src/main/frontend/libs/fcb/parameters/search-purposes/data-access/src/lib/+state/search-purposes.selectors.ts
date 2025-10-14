import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  SEARCH_PURPOSES_FEATURE_KEY,
  State,
  searchPurposesAdapter,
} from './search-purposes.reducer';

// Lookup the 'SearchPurposes' feature state managed by NgRx
export const getSearchPurposesState = createFeatureSelector<State>(
  SEARCH_PURPOSES_FEATURE_KEY
);

const { selectAll, selectEntities } = searchPurposesAdapter.getSelectors();

export const getSearchPurposesLoaded = createSelector(
  getSearchPurposesState,
  (state: State) => state.loaded
);

export const getSearchPurposesError = createSelector(
  getSearchPurposesState,
  (state: State) => state.error
);

export const getAllSearchPurposes = createSelector(
  getSearchPurposesState,
  (state: State) => selectAll(state)
);

export const getSearchPurposesEntities = createSelector(
  getSearchPurposesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getSearchPurposesState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getSearchPurposesEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getSearchPurposesState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getSearchPurposesState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getSearchPurposesState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getSearchPurposesState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getSearchPurposesState,
  (state: State) => state.btnState
);
