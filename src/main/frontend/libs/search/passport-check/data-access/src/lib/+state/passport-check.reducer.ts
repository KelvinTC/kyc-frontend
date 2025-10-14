import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as PassportCheckActions from './passport-check.actions';
import { PassportCheckEntity } from './passport-check.models';

export const PASSPORT_CHECK_FEATURE_KEY = 'passportCheck';

export interface State extends EntityState<PassportCheckEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | undefined;
  selectedPassportCheck: PassportCheckEntity | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface PassportCheckPartialState {
  readonly [PASSPORT_CHECK_FEATURE_KEY]: State;
}

export const passportCheckAdapter: EntityAdapter<PassportCheckEntity> =
  createEntityAdapter<PassportCheckEntity>();

export const initialState: State = passportCheckAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedPassportCheck: null,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
});

const passportCheckReducer = createReducer(
  initialState,
  on(
    PassportCheckActions.getPaginatedPassportCheck,
    PassportCheckActions.getAllPassportCheck,
    (state) => ({
      ...state,
      loading: true,
    })
  ),
  on(
    PassportCheckActions.createPassportCheck,
    PassportCheckActions.validatePassport,
     (state) => ({
    ...state,
    btnState: ClrLoadingState.LOADING,
    loaded: false,
    error: undefined,
  })),
  on(
    PassportCheckActions.createPassportCheckuccess,
    PassportCheckActions.validatePassportSuccess,
    (state, { passportCheckDetails }) => ({
      ...state,
      loading: false,
      loaded: true,
      btnState: ClrLoadingState.DEFAULT,
      selectedPassportCheck: passportCheckDetails,
    })
  ),
  on(
    PassportCheckActions.getAllPassportCheckSuccess,
     (state, { passportCheck }) =>
    passportCheckAdapter.setAll(passportCheck, {
      ...state,
      loading: false,
      loaded: true,
      total: passportCheck.length,
    })
  ),
  on(
    PassportCheckActions.getPaginatedPassportCheckSuccess,
    (state, { passportCheck, total, page }) =>
      passportCheckAdapter.setAll(passportCheck, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),
  on(
    PassportCheckActions.createPassportCheckFailure,
    PassportCheckActions.validatePassportFailure,
    PassportCheckActions.getAllPassportCheckFailure,
    PassportCheckActions.getPaginatedPassportCheckFailure,
     (state, { error }) => ({
    ...state,
    error: error,
    btnState: ClrLoadingState.ERROR,
  }))
);

export function reducer(state: State | undefined, action: Action) {
  return passportCheckReducer(state, action);
}
