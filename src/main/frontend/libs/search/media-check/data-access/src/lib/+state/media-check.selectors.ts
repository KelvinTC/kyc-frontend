import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  MEDIA_CHECK_FEATURE_KEY,
  State,
  mediaCheckAdapter,
  MediaCheckPartialState
} from './media-check.reducer';

// Lookup the 'MediaCheck' feature state managed by NgRx
export const getMediaCheckState = createFeatureSelector<MediaCheckPartialState, State>(
  MEDIA_CHECK_FEATURE_KEY
);

const { selectAll, selectEntities } = mediaCheckAdapter.getSelectors();

export const getMediaCheckLoaded = createSelector(
  getMediaCheckState,
  (state: State) => state.loaded
);

export const getMediaCheckError = createSelector(
  getMediaCheckState,
  (state: State) => state.error
);

export const getAllMediaCheck = createSelector(
  getMediaCheckState,
  (state: State) => selectAll(state)
);

export const getMediaCheckEntities = createSelector(
  getMediaCheckState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getMediaCheckState,
  (state: State) => state.selectedId
);

export const getSelected = (mediaCheckId: string | number) =>
  createSelector(getMediaCheckEntities, (entities) => entities[mediaCheckId]);

export const getSelectedMediaCheck = createSelector(
  getMediaCheckState,
  (state: State) => state.selectedMediaCheck
);

export const getTotalMediaCheck = createSelector(
  getMediaCheckState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getMediaCheckState,
  (state: State) => state.currentPage
);

export const getMediaCheckLoadingState = createSelector(
  getMediaCheckState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getMediaCheckState,
  (state: State) => state.btnState
);


