import { createReducer, on, Action } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';

import * as PasswordPolicyActions from './password-policy.actions';
import { PasswordPolicyEntity } from './password-policy.models';
import { ClrLoadingState } from '@clr/angular';

export const PASSWORDPOLICY_FEATURE_KEY = 'passwordPolicy';

export interface State extends EntityState<PasswordPolicyEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | null;
  selectedPasswordPolicy: PasswordPolicyEntity | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface PasswordPolicyPartialState {
  readonly [PASSWORDPOLICY_FEATURE_KEY]: State;
}

export const passwordPolicyAdapter: EntityAdapter<PasswordPolicyEntity> = createEntityAdapter<
  PasswordPolicyEntity
>();

export const initialState: State = passwordPolicyAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedPasswordPolicy: null,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
});

const passwordPolicyReducer = createReducer(
  initialState,
  on(PasswordPolicyActions.loadPasswordPolicy, (state) => ({
    ...state,
    loaded: false,
    error: null,
    loading: true,
  })),

  on(PasswordPolicyActions.updatePasswordPolicy, (state) => ({
    ...state,
    btnState: ClrLoadingState.LOADING,
    loaded: false,
    error: null,
  })),

  on(
    PasswordPolicyActions.loadPasswordPolicySuccess,
    (state, { passwordPolicy }) => ({
      ...state,
      loaded: true,
      loading: false,
      selectedPasswordPolicy: passwordPolicy,
    })
  ),

  on(
    PasswordPolicyActions.updatePasswordPolicySuccess,
    (state, { passwordPolicyDetails }) => ({
      ...state,
      loaded: true,
      btnState: ClrLoadingState.SUCCESS,
      selectedPasswordPolicy: passwordPolicyDetails,
    })
  ),

  on(PasswordPolicyActions.loadPasswordPolicyFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
    loaded: false,
  })),

  on(PasswordPolicyActions.updatePasswordPolicyFailure, (state, { error }) => ({
    ...state,
    error,
    btnState: ClrLoadingState.ERROR,
  }))
);

export function reducer(state: State | undefined, action: Action) {
  return passwordPolicyReducer(state, action);
}
