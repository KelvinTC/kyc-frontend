import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  WORLD_CHECK_RELATIONSHIPS_FEATURE_KEY,
  State,
  worldCheckRelationshipsAdapter,
} from './world-check-relationships.reducer';

// Lookup the 'WorldCheckRelationships' feature state managed by NgRx
export const getWorldCheckRelationshipsState = createFeatureSelector<State>(
  WORLD_CHECK_RELATIONSHIPS_FEATURE_KEY
);

const { selectAll, selectEntities } =
  worldCheckRelationshipsAdapter.getSelectors();

export const getWorldCheckRelationshipsLoaded = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.loaded
);

export const getWorldCheckRelationshipsError = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.error
);

export const getAllWorldCheckRelationships = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => selectAll(state)
);

export const getWorldCheckRelationshipsEntities = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.selectedId
);


export const getSelected = (worldCheckId: string | number) =>
  createSelector(getWorldCheckRelationshipsEntities, (entities) => entities[worldCheckId]);

export const getSelectedWorldCheckRelationship = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.selectedWorldCheckCaseRelationship
);

export const getTotalWorldCheckRelationships = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.currentPage
);

export const getWorldCheckRelationshipsLoadingState = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getWorldCheckRelationshipsState,
  (state: State) => state.btnState
);



