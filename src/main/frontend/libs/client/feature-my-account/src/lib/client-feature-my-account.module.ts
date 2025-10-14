import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { UserManagementPasswordPolicyDataAccessModule } from '@kyc/user-management/password-policy/data-access';
import { UserManagementUsersDataAccessModule } from '@kyc/user-management/users/data-access';
import { UserManagementUsersUiModule } from '@kyc/user-management/users/ui';
import { SharedUiModule } from '@kyc/shared/ui';

@NgModule({
  imports: [
    CommonModule,
    UserManagementUsersUiModule,
    UserManagementUsersDataAccessModule,
    ClarityModule,
    SharedUiModule,
    UserManagementPasswordPolicyDataAccessModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'settings', pathMatch: 'full' },
      { path: 'settings', component: ListComponent },

    ]),
  ],
  declarations: [
    ListComponent
  ],
})
export class ClientFeatureMyAccountModule {}
