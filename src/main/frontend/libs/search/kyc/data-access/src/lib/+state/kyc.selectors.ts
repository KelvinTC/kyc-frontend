import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  KYC_FEATURE_KEY,
  State,
  kycAdapter,
  KycPartialState
} from './kyc.reducer';

// Lookup the 'Kyc' feature state managed by NgRx
export const getKycState =
  createFeatureSelector<
  KycPartialState,
  State
  >(KYC_FEATURE_KEY);

const { selectAll, selectEntities } = kycAdapter.getSelectors();

export const getKycLoaded = createSelector(
  getKycState,
  (state: State) => state.loaded
);

export const getKycError = createSelector(
  getKycState,
  (state: State) => state.error
);

export const getAllKyc = createSelector(getKycState, (state: State) =>
  selectAll(state)
);

export const getKycEntities = createSelector(
  getKycState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getKycState,
  (state: State) => state.selectedId
);

export const getSelected = (kycId: string | number) =>
  createSelector(getKycEntities, (entities) => entities[kycId]);

export const getSelectedKyc = createSelector(
  getKycState,
  (state: State) => state.selectedKyc
);

export const getTotalKyc = createSelector(
  getKycState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getKycState,
  (state: State) => state.currentPage
);

export const getKycLoadingState = createSelector(
  getKycState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getKycState,
  (state: State) => state.btnState
);

