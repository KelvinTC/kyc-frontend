import { Injectable } from '@angular/core';

import { select, Store } from '@ngrx/store';

import * as fromGroupPermissions from './group-permissions.reducer';
import * as GroupPermissionsSelectors from './group-permissions.selectors';
import * as GroupPermissionsActions from './group-permissions.actions';
import { ClrDatagridStateInterface } from '@clr/angular';

@Injectable()
export class GroupPermissionsFacade {
  loaded$ = this.store.pipe(
    select(GroupPermissionsSelectors.getGroupPermissionsLoaded)
  );
  allGroupPermissions$ = this.store.pipe(
    select(GroupPermissionsSelectors.getAllGroupPermissions)
  );
  loading$ = this.store.pipe(
    select(GroupPermissionsSelectors.getGroupPermissionsLoadingState)
  );
  totalGroupPermissions$ = this.store.pipe(
    select(GroupPermissionsSelectors.getTotalGroupPermissions)
  );
  btnState$ = this.store.pipe(select(GroupPermissionsSelectors.getBtnState));
  unassignedPermissions$ = this.store.pipe(
    select(GroupPermissionsSelectors.getUnassignedPermissionsState)
  );

  constructor(
    private store: Store<fromGroupPermissions.GroupPermissionsPartialState>
  ) {}

  getPaginatedGroupPermissions(
    groupId: string | number,
    state: ClrDatagridStateInterface
  ) {
    this.store.dispatch(
      GroupPermissionsActions.loadPaginatedGroupPermissions({ groupId, state })
    );
  }

  getAllGroupPermissions(groupId: string | number) {
    this.store.dispatch(
      GroupPermissionsActions.loadAllGroupPermissions(groupId)
    );
  }

  createGroupPermissions(groupId: string, permissionIds: number[]) {
    this.store.dispatch(
      GroupPermissionsActions.createGroupPermissions(groupId, permissionIds)
    );
  }

  deleteGroupPermissions(groupPermissionIds: number[]) {
    this.store.dispatch(
      GroupPermissionsActions.deleteGroupPermissions(groupPermissionIds)
    );
  }

  getAdminUnassignedGroupPermissions(groupId: string) {
    this.store.dispatch(
      GroupPermissionsActions.loadAdminUnassignedGroupPermissions(groupId)
    );
  }

  getClientUnassignedGroupPermissions(groupId: string) {
    this.store.dispatch(
      GroupPermissionsActions.loadClientUnassignedGroupPermissions(groupId)
    );
  }

  getFiUnassignedGroupPermissions(groupId: string) {
    this.store.dispatch(
      GroupPermissionsActions.loadFiUnassignedGroupPermissions(groupId)
    );
  }
}
