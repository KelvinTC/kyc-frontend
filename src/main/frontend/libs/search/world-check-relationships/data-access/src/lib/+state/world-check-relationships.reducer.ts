import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as WorldCheckRelationshipsActions from './world-check-relationships.actions';
import { WorldCheckRelationshipsEntity } from './world-check-relationships.models';

export const WORLD_CHECK_RELATIONSHIPS_FEATURE_KEY = 'worldCheckRelationships';

export interface State extends EntityState<WorldCheckRelationshipsEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | undefined;
  selectedWorldCheckCaseRelationship: WorldCheckRelationshipsEntity | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface WorldCheckRelationshipsPartialState {
  readonly [WORLD_CHECK_RELATIONSHIPS_FEATURE_KEY]: State;
}

export const worldCheckRelationshipsAdapter: EntityAdapter<WorldCheckRelationshipsEntity> =
  createEntityAdapter<WorldCheckRelationshipsEntity>();

export const initialState: State =
  worldCheckRelationshipsAdapter.getInitialState({
    loaded: false,
    loading: false,
    error: undefined,
    selectedWorldCheckCaseRelationship: null,
    total: 0,
    btnState: ClrLoadingState.DEFAULT,
    currentPage: 0,
  });

const worldCheckRelationshipsReducer = createReducer(
  initialState,
  on(
    WorldCheckRelationshipsActions.getPaginatedWorldCheckCaseRelationships,
    WorldCheckRelationshipsActions.getAllWorldCheckCaseRelationships,
    WorldCheckRelationshipsActions.getWorldCheckProfile,
    (state) => ({
      ...state,
      loading: true,
    })
  ),
  on(
    WorldCheckRelationshipsActions.getPaginatedWorldCheckCaseRelationshipsSuccess,
    (state, { worldCheckCaseRelationships, total, page }) =>
      worldCheckRelationshipsAdapter.setAll(worldCheckCaseRelationships, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),
  on(
    WorldCheckRelationshipsActions.getWorldCheckProfileSuccess,
    (state, { worldCheckProfileDetails }) => ({
      ...state,
      loading: false,
      loaded: true,
      selectedWorldCheckCaseRelationship: worldCheckProfileDetails,
    })
  ),
  on(
    WorldCheckRelationshipsActions.getAllWorldCheckCaseRelationshipsSuccess,
     (state, { worldCheckCaseRelationships }) =>
     worldCheckRelationshipsAdapter.setAll(worldCheckCaseRelationships, {
      ...state,
      loading: false,
      loaded: true,
      total: worldCheckCaseRelationships.length,
    })
  ),
  on(
    WorldCheckRelationshipsActions.getPaginatedWorldCheckCaseRelationshipsFailure,
    WorldCheckRelationshipsActions.getAllWorldCheckCaseRelationshipsFailure,
    WorldCheckRelationshipsActions.getWorldCheckProfileFailure,
    (state, { error }) => ({ 
      ...state,
      loading: false,
      loaded: false,
      error: error,
     })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return worldCheckRelationshipsReducer(state, action);
}
