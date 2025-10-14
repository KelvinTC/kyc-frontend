import { Injectable } from '@angular/core';

import { select, Store } from '@ngrx/store';

import * as fromPermissions from './permissions.reducer';
import * as PermissionsSelectors from './permissions.selectors';
import * as PermissionsActions from './permissions.actions';
import { ClrDatagridStateInterface } from '@clr/angular';
import { PermissionsEntity } from './permissions.models';

@Injectable()
export class PermissionsFacade {
  loaded$ = this.store.pipe(select(PermissionsSelectors.getPermissionsLoaded));
  allPermissions$ = this.store.pipe(
    select(PermissionsSelectors.getAllPermissions)
  );
  selectedPermission$ = this.store.pipe(
    select(PermissionsSelectors.getSelectedPermission)
  );
  loading$ = this.store.pipe(
    select(PermissionsSelectors.getPermissionsLoadingState)
  );
  totalPermissions$ = this.store.pipe(
    select(PermissionsSelectors.getTotalPermissions)
  );
  btnState$ = this.store.pipe(select(PermissionsSelectors.getBtnState));

  constructor(private store: Store<fromPermissions.PermissionsPartialState>) {}

  getPaginatedPermissions(state: ClrDatagridStateInterface) {
    this.store.dispatch(PermissionsActions.getPaginatedPermissions({ state }));
  }

  getAllPermissions() {
    this.store.dispatch(PermissionsActions.getAllPermissions());
  }

  getAllClientAccessiblePermissions() {
    this.store.dispatch(PermissionsActions.getAllClientAccessiblePermissions());
  }


  updatePermission(permissionId: string | number, permission: PermissionsEntity) {
    this.store.dispatch(PermissionsActions.updatePermission(permissionId, permission));
  }
}
