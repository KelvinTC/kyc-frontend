import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  FCB_FEATURE_KEY,
  State,
  fcbAdapter,
  FcbPartialState
} from './fcb.reducer';

// Lookup the 'Fcb' feature state managed by NgRx
export const getFcbState =
  createFeatureSelector<
  FcbPartialState,
  State
  >(FCB_FEATURE_KEY);

const { selectAll, selectEntities } = fcbAdapter.getSelectors();

export const getFcbLoaded = createSelector(
  getFcbState,
  (state: State) => state.loaded
);

export const getFcbError = createSelector(
  getFcbState,
  (state: State) => state.error
);

export const getAllFcb = createSelector(getFcbState, (state: State) =>
  selectAll(state)
);

export const getFcbEntities = createSelector(
  getFcbState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getFcbState,
  (state: State) => state.selectedId
);

export const getSelected = (fcbId: string | number) =>
  createSelector(getFcbEntities, (entities) => entities[fcbId]);

export const getSelectedFcb = createSelector(
  getFcbState,
  (state: State) => state.selectedFcb
);

export const getTotalFcb = createSelector(
  getFcbState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getFcbState,
  (state: State) => state.currentPage
);

export const getFcbLoadingState = createSelector(
  getFcbState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getFcbState,
  (state: State) => state.btnState
);

