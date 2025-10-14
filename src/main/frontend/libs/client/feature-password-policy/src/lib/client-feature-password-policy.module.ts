import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserManagementPasswordPolicyUiModule } from '@kyc/user-management/password-policy/ui';
import { UserManagementPasswordPolicyDataAccessModule } from '@kyc/user-management/password-policy/data-access';
import { ClarityModule } from '@clr/angular';
import { ListComponent } from './list/list.component';

@NgModule({
  imports: [
    CommonModule,
    UserManagementPasswordPolicyUiModule,
    UserManagementPasswordPolicyDataAccessModule,
    ClarityModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListComponent },
    ]),
  ],
  declarations: [
    ListComponent
  ],
})
export class ClientFeaturePasswordPolicyModule {}
