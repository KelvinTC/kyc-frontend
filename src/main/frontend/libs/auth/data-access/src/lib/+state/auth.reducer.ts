import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action, INIT, MetaReducer } from '@ngrx/store';

import * as AuthActions from './auth.actions';
import { AuthEntity } from './auth.models';
import { ClrLoadingState } from '@clr/angular';

export const AUTH_FEATURE_KEY = 'auth';

export interface State extends EntityState<AuthEntity> {
  loaded: boolean; // has the Auth list been loaded
  loading: boolean;
  error?: Error | null; // last known error (if any)
  btnState: ClrLoadingState | null;
}

export interface AuthPartialState {
  readonly [AUTH_FEATURE_KEY]: State;
}

export const authAdapter: EntityAdapter<AuthEntity> =
  createEntityAdapter<AuthEntity>();

export const initialState: State = authAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  btnState: ClrLoadingState.DEFAULT,
});

const authReducer = createReducer(
  initialState,
  on(
    AuthActions.AdminLogin,
    AuthActions.SendOtp,
    AuthActions.GetTenant,
    (state) => ({
      ...state,
      loading: true,
      error: undefined,
      btnState: ClrLoadingState.LOADING,
    })
  ),

  on(
    AuthActions.LoginSuccess,
    AuthActions.SendOtpSuccess,
    AuthActions.GetTenantSuccess,
     (state) => ({
    ...state,
    loading: false,
    loaded: true,
    error: undefined,
    btnState: ClrLoadingState.SUCCESS,
  })),

  on(
    AuthActions.LoginFailure,
    AuthActions.SendOtpFailure,
    AuthActions.GetTenantFailure,
     (state, {error}) => ({
    ...state,
    loading: false,
    error: error,
    loaded: false,
    btnState: ClrLoadingState.ERROR,
  }))

);

export function reducer(state: State | undefined, action: Action) {
  return authReducer(state, action);
}

export function logout(reducer: any) {
  return (state: any, action: any) => {
    if (action != null && action.type === AuthActions.Logout.type) {
      return reducer(undefined, { type: INIT });
    }
    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer[] = [logout];
