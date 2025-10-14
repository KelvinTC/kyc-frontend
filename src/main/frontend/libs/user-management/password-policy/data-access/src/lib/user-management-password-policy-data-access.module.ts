import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromPasswordPolicy from './+state/password-policy.reducer';
import { PasswordPolicyEffects } from './+state/password-policy.effects';
import { PasswordPolicyFacade } from './+state/password-policy.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromPasswordPolicy.PASSWORDPOLICY_FEATURE_KEY,
      fromPasswordPolicy.reducer
    ),
    EffectsModule.forFeature([PasswordPolicyEffects]),
  ],
  providers: [PasswordPolicyFacade],
})
export class UserManagementPasswordPolicyDataAccessModule {}
