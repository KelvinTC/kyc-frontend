import { Injectable } from '@angular/core';

import { select, Store } from '@ngrx/store';

import * as fromUserPermissions from './user-permissions.reducer';
import * as UserPermissionsSelectors from './user-permissions.selectors';
import * as UserPermissionsActions from './user-permissions.actions';
import { ClrDatagridStateInterface } from '@clr/angular';

@Injectable()
export class UserPermissionsFacade {
  loaded$ = this.store.pipe(
    select(UserPermissionsSelectors.getUserPermissionsLoaded)
  );
  allUserPermissions$ = this.store.pipe(
    select(UserPermissionsSelectors.getAllUserPermissions)
  );
  loading$ = this.store.pipe(
    select(UserPermissionsSelectors.getUserPermissionsLoadingState)
  );
  totalUserPermissions$ = this.store.pipe(
    select(UserPermissionsSelectors.getTotalUserPermissions)
  );
  btnState$ = this.store.pipe(select(UserPermissionsSelectors.getBtnState));
  unassignedPermissions$ = this.store.pipe(
    select(UserPermissionsSelectors.getUnassignedPermissionsState)
  );

  constructor(
    private store: Store<fromUserPermissions.UserPermissionsPartialState>
  ) {}

  getPaginatedUserPermissions(
    userId: string | number,
    state: ClrDatagridStateInterface
  ) {
    this.store.dispatch(
      UserPermissionsActions.loadPaginatedUserPermissions({ userId, state })
    );
  }

  getAllUserPermissions(userId: string | number) {
    this.store.dispatch(UserPermissionsActions.loadAllUserPermissions(userId));
  }

  createUserPermissions(userId: string, permissionIds: number[]) {
    this.store.dispatch(
      UserPermissionsActions.createUserPermissions(userId, permissionIds)
    );
  }

  deleteUserPermissions(userPermissionIds: number[]) {
    this.store.dispatch(
      UserPermissionsActions.deleteUserPermissions(userPermissionIds)
    );
  }

  getAdminUnassignedUserPermissions(userId: string) {
    this.store.dispatch(
      UserPermissionsActions.loadAdminUnassignedUserPermissions(userId)
    );
  }

  getClientUnassignedUserPermissions(userId: string) {
    this.store.dispatch(
      UserPermissionsActions.loadClientUnassignedUserPermissions(userId)
    );
  }

}
