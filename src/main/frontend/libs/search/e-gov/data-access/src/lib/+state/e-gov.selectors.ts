import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  E_GOV_FEATURE_KEY,
  State,
  eGovAdapter,
  EGovPartialState
} from './e-gov.reducer';

// Lookup the 'EGov' feature state managed by NgRx
export const getEGovState = createFeatureSelector<EGovPartialState, State>(
  E_GOV_FEATURE_KEY
);

const { selectAll, selectEntities } = eGovAdapter.getSelectors();

export const getEGovLoaded = createSelector(
  getEGovState,
  (state: State) => state.loaded
);

export const getEGovError = createSelector(
  getEGovState,
  (state: State) => state.error
);

export const getAllEGov = createSelector(
  getEGovState,
  (state: State) => selectAll(state)
);

export const getAllEGovBatches = createSelector(
  getEGovState,
  (state: State) => state.eGovBatches
);

export const getEGovEntities = createSelector(
  getEGovState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getEGovState,
  (state: State) => state.selectedId
);

export const getSelected = (eGovId: string | number) =>
  createSelector(getEGovEntities, (entities) => entities[eGovId]);

export const getSelectedEGov = createSelector(
  getEGovState,
  (state: State) => state.selectedEGov
);

export const getTotalEGov = createSelector(
  getEGovState,
  (state: State) => state.total
);

export const getTotalEGovBatches = createSelector(
  getEGovState,
  (state: State) => state.totalBatches
);

export const getCurrentPageState = createSelector(
  getEGovState,
  (state: State) => state.currentPage
);

export const getBatchesCurrentPageState = createSelector(
  getEGovState,
  (state: State) => state.currentBatchesPage
);

export const getEGovLoadingState = createSelector(
  getEGovState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getEGovState,
  (state: State) => state.btnState
);


