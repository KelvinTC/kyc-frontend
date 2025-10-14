import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as FcbActions from './fcb.actions';
import { FcbEntity } from './fcb.models';

export const FCB_FEATURE_KEY = 'fcb';

export interface State extends EntityState<FcbEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | undefined;
  selectedFcb: FcbEntity | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface FcbPartialState {
  readonly [FCB_FEATURE_KEY]: State;
}

export const fcbAdapter: EntityAdapter<FcbEntity> =
  createEntityAdapter<FcbEntity>();

export const initialState: State = fcbAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedFcb: null,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0
});

const fcbReducer = createReducer(
  initialState,
  on(
    FcbActions.getPaginatedFcb,
    FcbActions.getAllFcb,
    FcbActions.getFcbById,
    (state) => ({
      ...state,
      loading: true,
    })
  ),
  on(FcbActions.getFcbByIdSuccess, (state, { fcbDetails }) => ({
    ...state,
    loading: false,
    loaded: true,
    selectedFcb: fcbDetails,
  })),

  on(
    FcbActions.getAllFcbSuccess,
    (state, { fcb }) =>
      fcbAdapter.setAll(fcb, {
        ...state,
        loading: false,
        loaded: true,
      })
  ),

  on(
    FcbActions.getPaginatedFcbSuccess,
    (state, { fcb, total, page }) =>
      fcbAdapter.setAll(fcb, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),

  on(
    FcbActions.getAllFcbFailure,
    FcbActions.getPaginatedFcbFailure,
    FcbActions.getFcbByIdFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      loaded: false,
      error: error,
    })
  ),

  on(
    FcbActions.createFcb,
    FcbActions.updateFcb,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      loading: true,
      error: undefined,
    })
  ),

  on(
    FcbActions.createFcbSuccess,
    FcbActions.updateFcbSuccess,
    (state) => ({
      ...state,
      loaded: true,
      loading: false,
      btnState: ClrLoadingState.SUCCESS,
    })
  ),

  on(
    FcbActions.createFcbFailure,
    FcbActions.updateFcbFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return fcbReducer(state, action);
}
