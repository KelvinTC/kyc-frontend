import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as WorldCheckActions from './world-check.actions';
import { WorldCheckEntity } from './world-check.models';

export const WORLD_CHECK_FEATURE_KEY = 'worldCheck';

export interface State extends EntityState<WorldCheckEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | undefined;
  selectedWorldCheck: WorldCheckEntity | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface WorldCheckPartialState {
  readonly [WORLD_CHECK_FEATURE_KEY]: State;
}

export const worldCheckAdapter: EntityAdapter<WorldCheckEntity> =
  createEntityAdapter<WorldCheckEntity>({
    selectId: (entity) => entity.caseSystemId,
  });

export const initialState: State = worldCheckAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedWorldCheck: null,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
});

const worldCheckReducer = createReducer(
  initialState,
  on(
    WorldCheckActions.getPaginatedWorldCheck,
    WorldCheckActions.getPaginatedWorldCheckOngoing,
    WorldCheckActions.getAllWorldCheck,
    WorldCheckActions.getAllWorldCheckOngoing,
    WorldCheckActions.getWorldCheckById,
    (state) => ({
      ...state,
      loading: true,
    })
  ),
  on(
    WorldCheckActions.getWorldCheckByIdSuccess,
    (state, { worldCheckDetails }) => ({
      ...state,
      loading: false,
      loaded: true,
      selectedWorldCheck: worldCheckDetails,
    })
  ),

  on(
    WorldCheckActions.getAllWorldCheckSuccess,
    WorldCheckActions.getAllWorldCheckOngoingSuccess,
     (state, { worldCheck }) =>
    worldCheckAdapter.setAll(worldCheck, {
      ...state,
      loading: false,
      loaded: true,
      total: worldCheck.length,
    })
  ),

  on(
    WorldCheckActions.getPaginatedWorldCheckSuccess,
    WorldCheckActions.getPaginatedWorldCheckOngoingSuccess,
    (state, { worldCheck, total, page }) =>
      worldCheckAdapter.setAll(worldCheck, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),

  on(
    WorldCheckActions.getAllWorldCheckFailure,
    WorldCheckActions.getPaginatedWorldCheckFailure,
    WorldCheckActions.getWorldCheckByIdFailure,
    WorldCheckActions.getPaginatedWorldCheckOngoingFailure,
    WorldCheckActions.getAllWorldCheckOngoingFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      loaded: false,
      error: error,
    })
  ),

  on(
    WorldCheckActions.createWorldCheck,
    WorldCheckActions.createWorldCheckCorporate,
    WorldCheckActions.updateWorldCheck,
    WorldCheckActions.activateOngoingScreening,
    WorldCheckActions.disableOngoingScreening,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),

  on(
    WorldCheckActions.createWorldCheckuccess,
    WorldCheckActions.createWorldCheckCorporateSuccess,
    WorldCheckActions.updateWorldCheckuccess,
    WorldCheckActions.activateOngoingScreeningSuccess,
    WorldCheckActions.disableOngoingScreeningSuccess,
    (state) => ({
      ...state,
      loaded: true,
      btnState: ClrLoadingState.SUCCESS,
    })
  ),

  on(
    WorldCheckActions.createWorldCheckFailure,
    WorldCheckActions.updateWorldCheckFailure,
    WorldCheckActions.activateOngoingScreeningFailure,
    WorldCheckActions.disableOngoingScreeningFailure,
    WorldCheckActions.createWorldCheckCorporateFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return worldCheckReducer(state, action);
}
