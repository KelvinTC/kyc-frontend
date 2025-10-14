import { createAction, props } from '@ngrx/store';
import {
  UsersEntity,
  CreateUserContext,

} from './users.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const createUser = createAction(
  '[Users] Create User',
  (userDetails: CreateUserContext) => ({ userDetails })
);

export const createUserSuccess = createAction(
  '[Users] Create User Success',
  (user: UsersEntity) => ({ user })
);

export const createUserFailure = createAction(
  '[Users] Create User Failure',
  props<{ error: Error }>()
);

export const updateUser = createAction(
  '[Users] Update User',
  (userDetails: UsersEntity, userId: string | number) => ({ userDetails, userId })
);

export const updateUserSuccess = createAction(
  '[Users] Update User Success',
  (user: UsersEntity) => ({ user })
);

export const updateUserFailure = createAction(
  '[Users] Update User Failure',
  props<{ error: Error }>()
);


export const deRegisterUser = createAction(
  '[Users] DeRegister User ',
  (userId: string | number) => ({ userId })
);

export const deRegisterUserSuccess = createAction(
  '[Users] DeRegister User Success'
);

export const deRegisterUserFailure = createAction(
  '[Users] DeRegister User Failure',
  props<{ error: Error }>()
);

export const getPaginatedUsers = createAction(
  '[Users] Get Paginated Users ',
  ( state: ClrDatagridStateInterface) => ({ state })
);

export const getPaginatedUsersSuccess = createAction(
  '[Users] Get Paginated Users Success',
  props<{ users: UsersEntity[]; total: number; page: number }>()
);

export const getPaginatedUsersFailure = createAction(
  '[Users] Get Paginated Users Failure',
  props<{ error: Error }>()
);

export const getAllUsers = createAction(
  '[Users] Get All Users'
  );

export const getAllUsersSuccess = createAction(
  '[Users] Get All Users Success',
  props<{ users: UsersEntity[] }>()
);

export const getAllUsersFailure = createAction(
  '[Users] Get All Users Failure',
  props<{ error: Error }>()
);

export const getMyAccount = createAction(
  '[Users] Get My Account'
);

export const getMyAccountSuccess = createAction(
  '[Users] Get My Account Success',
  (user: UsersEntity) => ({ user })
);

export const getMyAccountFailure = createAction(
  '[Users] Get My Account Failure',
  props<{ error: Error }>()
);