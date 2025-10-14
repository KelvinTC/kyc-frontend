import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  OCCUPATION_CLASSES_FEATURE_KEY,
  State,
  occupationClassesAdapter,
} from './occupation-classes.reducer';

// Lookup the 'OccupationClasses' feature state managed by NgRx
export const getOccupationClassesState = createFeatureSelector<State>(
  OCCUPATION_CLASSES_FEATURE_KEY
);

const { selectAll, selectEntities } = occupationClassesAdapter.getSelectors();

export const getOccupationClassesLoaded = createSelector(
  getOccupationClassesState,
  (state: State) => state.loaded
);

export const getOccupationClassesError = createSelector(
  getOccupationClassesState,
  (state: State) => state.error
);

export const getAllOccupationClasses = createSelector(
  getOccupationClassesState,
  (state: State) => selectAll(state)
);

export const getOccupationClassesEntities = createSelector(
  getOccupationClassesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getOccupationClassesState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getOccupationClassesEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getOccupationClassesState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getOccupationClassesState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getOccupationClassesState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getOccupationClassesState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getOccupationClassesState,
  (state: State) => state.btnState
);
