import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as UsersActions from './users.actions';
import { UsersEntity } from './users.models';

export const USERS_FEATURE_KEY = 'users';

export interface State extends EntityState<UsersEntity> {
  selectedId?: string | number;
  loaded: boolean;
  loading: boolean;
  error?: Error;
  total: number;
  btnState: ClrLoadingState;
  selectedUser: UsersEntity | null;
  currentPage: number;
}

export interface UsersPartialState {
  readonly [USERS_FEATURE_KEY]: State;
}

export const usersAdapter: EntityAdapter<UsersEntity> =
  createEntityAdapter<UsersEntity>();

export const initialState: State = usersAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  selectedUser: null,
  currentPage: 0,
});

const usersReducer = createReducer(
  initialState,
  on(UsersActions.getPaginatedUsers, (state) => ({
    ...state,
    loading: true,
    loaded: false,
    btnState: ClrLoadingState.LOADING,
    error: undefined,
  })),
  on(UsersActions.getAllUsers, (state) => ({
    ...state,
    loading: true,
    loaded: false,
    btnState: ClrLoadingState.LOADING,
    error: undefined,
  })),
  on(
    UsersActions.createUser,
    UsersActions.updateUser,
    UsersActions.getMyAccount,
     UsersActions.deRegisterUser, (state) => ({
    ...state,
    btnState: ClrLoadingState.LOADING,
    error: undefined,
    loaded: false,
    loading: true,
  })),

  on(UsersActions.getPaginatedUsersSuccess, (state, { users, total, page }) =>
    usersAdapter.setAll(users, {
      ...state,
      loading: false,
      loaded: true,
      total: total,
      btnState: ClrLoadingState.DEFAULT,
      currentPage: page,
    })
  ),

  on(UsersActions.getMyAccountSuccess, (state, { user }) =>
  ({
    ...state,
    loading: false,
    loaded: true,
    selectedUser: user,
    btnState: ClrLoadingState.DEFAULT,
  })
),

  on(UsersActions.getAllUsersSuccess, (state, { users }) =>
    usersAdapter.setAll(users, {
      ...state,
      loading: false,
      loaded: true,
      btnState: ClrLoadingState.DEFAULT,
    })
  ),

  on(
    UsersActions.createUserSuccess,
    UsersActions.updateUserSuccess,
    UsersActions.deRegisterUserSuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      loading: false,
    })
  ),

  on(
    UsersActions.createUserFailure,
    UsersActions.updateUserFailure,
    UsersActions.getMyAccountFailure,
    UsersActions.deRegisterUserFailure,
    UsersActions.getPaginatedUsersFailure,
    UsersActions.getAllUsersFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      btnState: ClrLoadingState.ERROR,
      loading: false,
      loaded: false,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return usersReducer(state, action);
}
