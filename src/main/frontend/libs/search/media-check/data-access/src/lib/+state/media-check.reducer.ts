import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as MediaCheckActions from './media-check.actions';
import { ArticleSummary, FullArticle, MediaCheckEntity, Result } from './media-check.models';

export const MEDIA_CHECK_FEATURE_KEY = 'mediaCheck';

export interface State extends EntityState<MediaCheckEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | undefined;
  selectedMediaCheck: FullArticle | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface MediaCheckPartialState {
  readonly [MEDIA_CHECK_FEATURE_KEY]: State;
}

export const mediaCheckAdapter: EntityAdapter<MediaCheckEntity> =
  createEntityAdapter<MediaCheckEntity>();

export const initialState: State = mediaCheckAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedMediaCheck: null,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
});

const mediaCheckReducer = createReducer(
  initialState,
  on(
    MediaCheckActions.getPaginatedMediaCheck,
    MediaCheckActions.getAllMediaCheck,
    MediaCheckActions.getMediaCheckById,
    (state) => ({
      ...state,
      loading: true,
    })
  ),
  on(
    MediaCheckActions.getMediaCheckByIdSuccess,
    (state, { mediaCheckDetails }) => ({
      ...state,
      loading: false,
      loaded: true,
      selectedMediaCheck: getArticle(mediaCheckDetails),
    })
  ),
  on(
    MediaCheckActions.getAllMediaCheckSuccess,
     (state, { mediaCheck }) =>
    mediaCheckAdapter.setAll([mediaCheck], {
      ...state,
      loading: false,
      loaded: true,
      total: mediaCheck.results.length,
    })
  ),
  on(
    MediaCheckActions.getPaginatedMediaCheckSuccess,
    (state, { mediaCheck, total, page }) =>
      mediaCheckAdapter.setAll(mediaCheck, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),
  on(
    MediaCheckActions.getAllMediaCheckFailure,
    MediaCheckActions.getPaginatedMediaCheckFailure,
    MediaCheckActions.getMediaCheckByIdFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      loaded: false,
      error: error,
    })
  ),
);

export function reducer(state: State | undefined, action: Action) {
  return mediaCheckReducer(state, action);
}
function getArticle(mediaCheckDetails: FullArticle): FullArticle {
  console.log('Full Article',mediaCheckDetails);
  return mediaCheckDetails;

}

