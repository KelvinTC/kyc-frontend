import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  EMPLOYER_INDUSTRIES_FEATURE_KEY,
  State,
  employerIndustriesAdapter,
} from './employer-industries.reducer';

// Lookup the 'EmployerIndustries' feature state managed by NgRx
export const getEmployerIndustriesState = createFeatureSelector<State>(
  EMPLOYER_INDUSTRIES_FEATURE_KEY
);

const { selectAll, selectEntities } = employerIndustriesAdapter.getSelectors();

export const getEmployerIndustriesLoaded = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.loaded
);

export const getEmployerIndustriesError = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.error
);

export const getAllEmployerIndustries = createSelector(
  getEmployerIndustriesState,
  (state: State) => selectAll(state)
);

export const getEmployerIndustriesEntities = createSelector(
  getEmployerIndustriesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getEmployerIndustriesEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getEmployerIndustriesState,
  (state: State) => state.btnState
);
