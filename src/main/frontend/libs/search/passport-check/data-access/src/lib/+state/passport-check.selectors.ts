import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  PASSPORT_CHECK_FEATURE_KEY,
  State,
  passportCheckAdapter,
  PassportCheckPartialState
} from './passport-check.reducer';

// Lookup the 'PassportCheck' feature state managed by NgRx
export const getPassportCheckState = createFeatureSelector<PassportCheckPartialState, State>(
  PASSPORT_CHECK_FEATURE_KEY
);

const { selectAll, selectEntities } = passportCheckAdapter.getSelectors();

export const getPassportCheckLoaded = createSelector(
  getPassportCheckState,
  (state: State) => state.loaded
);

export const getPassportCheckError = createSelector(
  getPassportCheckState,
  (state: State) => state.error
);

export const getAllPassportCheck = createSelector(
  getPassportCheckState,
  (state: State) => selectAll(state)
);

export const getPassportCheckEntities = createSelector(
  getPassportCheckState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getPassportCheckState,
  (state: State) => state.selectedId
);

export const getSelected = (passportCheckId: string | number) =>
  createSelector(getPassportCheckEntities, (entities) => entities[passportCheckId]);

export const getSelectedPassportCheck = createSelector(
  getPassportCheckState,
  (state: State) => state.selectedPassportCheck
);

export const getTotalPassportCheck = createSelector(
  getPassportCheckState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getPassportCheckState,
  (state: State) => state.currentPage
);

export const getPassportCheckLoadingState = createSelector(
  getPassportCheckState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getPassportCheckState,
  (state: State) => state.btnState
);


