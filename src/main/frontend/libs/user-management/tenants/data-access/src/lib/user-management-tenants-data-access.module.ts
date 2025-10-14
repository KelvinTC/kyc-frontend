import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromTenants from './+state/tenants.reducer';
import { TenantsEffects } from './+state/tenants.effects';
import { TenantsFacade } from './+state/tenants.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromTenants.TENANTS_FEATURE_KEY,
      fromTenants.reducer
    ),
    EffectsModule.forFeature([TenantsEffects]),
  ],
  providers: [TenantsFacade],
})
export class UserManagementTenantsDataAccessModule {}
