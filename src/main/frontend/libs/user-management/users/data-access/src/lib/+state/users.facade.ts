import { Injectable } from '@angular/core';

import { select, Store } from '@ngrx/store';

import * as fromUsers from './users.reducer';
import * as UsersSelectors from './users.selectors';
import * as UsersActions from './users.actions';
import { ClrDatagridStateInterface } from '@clr/angular';
import {
  CreateUserContext, UsersEntity,
} from './users.models';

@Injectable()
export class UsersFacade {
  loaded$ = this.store.pipe(select(UsersSelectors.getUsersLoaded));
  allUsers$ = this.store.pipe(select(UsersSelectors.getAllUsers));
  selectedUser$ = this.store.pipe(select(UsersSelectors.getSelectedUser));
  loading$ = this.store.pipe(select(UsersSelectors.getUsersLoadingState));
  totalUsers$ = this.store.pipe(select(UsersSelectors.getTotalUsers));
  btnState$ = this.store.pipe(select(UsersSelectors.getBtnState));

  constructor(private store: Store<fromUsers.UsersPartialState>) {}

  createUser(userDetails: CreateUserContext){
    this.store.dispatch(UsersActions.createUser(userDetails));
  }

  updateUser(userDetails: UsersEntity, userId: string | number){
    this.store.dispatch(UsersActions.updateUser(userDetails,userId));
  }

  
  getMyAccount(){
    this.store.dispatch(UsersActions.getMyAccount());
  }

  deRegisterUser(userId: string | number){
    this.store.dispatch(UsersActions.deRegisterUser(userId));

  }

  getPaginatedUsers(state: ClrDatagridStateInterface){
    this.store.dispatch(
      UsersActions.getPaginatedUsers(state)
    )
  }

  getAllUsers(){
    this.store.dispatch(
      UsersActions.getAllUsers()
    );
  }




}
