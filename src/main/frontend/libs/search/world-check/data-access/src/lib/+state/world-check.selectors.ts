import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  WORLD_CHECK_FEATURE_KEY,
  State,
  worldCheckAdapter,
  WorldCheckPartialState
} from './world-check.reducer';

// Lookup the 'WorldCheck' feature state managed by NgRx
export const getWorldCheckState = createFeatureSelector<WorldCheckPartialState, State>(
  WORLD_CHECK_FEATURE_KEY
);

const { selectAll, selectEntities } = worldCheckAdapter.getSelectors();

export const getWorldCheckLoaded = createSelector(
  getWorldCheckState,
  (state: State) => state.loaded
);

export const getWorldCheckError = createSelector(
  getWorldCheckState,
  (state: State) => state.error
);

export const getAllWorldCheck = createSelector(
  getWorldCheckState,
  (state: State) => selectAll(state)
);

export const getWorldCheckEntities = createSelector(
  getWorldCheckState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getWorldCheckState,
  (state: State) => state.selectedId
);

export const getSelected = (worldCheckId: string | number) =>
  createSelector(getWorldCheckEntities, (entities) => entities[worldCheckId]);

export const getSelectedWorldCheck = createSelector(
  getWorldCheckState,
  (state: State) => state.selectedWorldCheck
);

export const getTotalWorldCheck = createSelector(
  getWorldCheckState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getWorldCheckState,
  (state: State) => state.currentPage
);

export const getWorldCheckLoadingState = createSelector(
  getWorldCheckState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getWorldCheckState,
  (state: State) => state.btnState
);


