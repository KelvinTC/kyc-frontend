import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  LOAN_PURPOSES_FEATURE_KEY,
  State,
  loanPurposesAdapter,
} from './loan-purposes.reducer';

// Lookup the 'LoanPurposes' feature state managed by NgRx
export const getLoanPurposesState = createFeatureSelector<State>(
  LOAN_PURPOSES_FEATURE_KEY
);

const { selectAll, selectEntities } = loanPurposesAdapter.getSelectors();

export const getLoanPurposesLoaded = createSelector(
  getLoanPurposesState,
  (state: State) => state.loaded
);

export const getLoanPurposesError = createSelector(
  getLoanPurposesState,
  (state: State) => state.error
);

export const getAllLoanPurposes = createSelector(
  getLoanPurposesState,
  (state: State) => selectAll(state)
);

export const getLoanPurposesEntities = createSelector(
  getLoanPurposesState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getLoanPurposesState,
  (state: State) => state.selectedId
);

export const getSelected = (entityId: string | number) =>
  createSelector(getLoanPurposesEntities, (entities) => entities[entityId]);

export const getSelectedEntity = createSelector(
  getLoanPurposesState,
  (state: State) => state.selectedEntity
);

export const getTotalEntities = createSelector(
  getLoanPurposesState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getLoanPurposesState,
  (state: State) => state.currentPage
);

export const getEntitiesLoadingState = createSelector(
  getLoanPurposesState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getLoanPurposesState,
  (state: State) => state.btnState
);
