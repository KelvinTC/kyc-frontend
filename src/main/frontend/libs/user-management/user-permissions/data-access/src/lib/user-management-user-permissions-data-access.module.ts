import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromUserPermissions from './+state/user-permissions.reducer';
import { UserPermissionsEffects } from './+state/user-permissions.effects';
import { UserPermissionsFacade } from './+state/user-permissions.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromUserPermissions.USERPERMISSIONS_FEATURE_KEY,
      fromUserPermissions.reducer
    ),
    EffectsModule.forFeature([UserPermissionsEffects]),
  ],
  providers: [UserPermissionsFacade],
})
export class UserManagementUserPermissionsDataAccessModule {}
