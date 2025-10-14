import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromPermissions from './+state/permissions.reducer';
import { PermissionsEffects } from './+state/permissions.effects';
import { PermissionsFacade } from './+state/permissions.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromPermissions.PERMISSIONS_FEATURE_KEY,
      fromPermissions.reducer
    ),
    EffectsModule.forFeature([PermissionsEffects]),
  ],
  providers: [PermissionsFacade],
})
export class UserManagementPermissionsDataAccessModule {}
