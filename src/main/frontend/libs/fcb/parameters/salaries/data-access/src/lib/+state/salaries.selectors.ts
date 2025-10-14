import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  SALARIES_FEATURE_KEY,
  State,
  salariesAdapter,
} from './salaries.reducer';

// Lookup the 'Salaries' feature state managed by NgRx
export const getSalariesState = createFeatureSelector<State>(
  SALARIES_FEATURE_KEY
);

const { selectAll, selectEntities } = salariesAdapter.getSelectors();

export const getSalariesLoaded = createSelector(
  getSalariesState,
  (state: State) => state.loaded
);

export const getSalariesError = createSelector(
  getSalariesState,
  (state: State) => state.error
);

export const getAllSalaries = createSelector(
  getSalariesState,
  (state: State) => selectAll(state)
);

export const getSalariesEntities = createSelector(
  getSalariesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getSalariesState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getSalariesEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getSalariesState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getSalariesState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getSalariesState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getSalariesState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getSalariesState,
  (state: State) => state.btnState
);
