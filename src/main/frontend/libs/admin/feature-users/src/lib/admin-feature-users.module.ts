import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ListUsersComponent } from './list-users/list-users.component';
import { ClarityModule } from '@clr/angular';
import { UserManagementUsersDataAccessModule } from '@kyc/user-management/users/data-access';
import { UserManagementUsersUiModule } from '@kyc/user-management/users/ui';
import { UserManagementUserPermissionsDataAccessModule } from '@kyc/user-management/user-permissions/data-access';
import { UserManagementPermissionsDataAccessModule } from '@kyc/user-management/permissions/data-access';
import { UserManagementUserPermissionsUiModule } from '@kyc/user-management/user-permissions/ui';
import { UserManagementGroupsDataAccessModule } from '@kyc/user-management/groups/data-access';
import { UserManagementPasswordPolicyDataAccessModule } from '@kyc/user-management/password-policy/data-access';
import { SharedUiModule } from '@kyc/shared/ui';
import { CreateUserComponent } from './create-user/create-user.component';
// import { ChangeUserStatusComponent } from './change-user-status/change-user-status.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { UserInformationComponent } from './user-information/user-information.component';
import { UserManagementTenantsDataAccessModule } from '@kyc/user-management/tenants/data-access';
import { DeRegisterUserComponent } from './de-register-user/de-register-user.component';
// import { ViewUserPermissionsComponent } from './view-user-permissions/view-user-permissions.component';
// import { AddPermissionsComponent } from './add-permissions/add-permissions.component';

@NgModule({
  imports: [
    CommonModule,
    UserManagementUsersUiModule,
    UserManagementUsersDataAccessModule,
    UserManagementTenantsDataAccessModule,
    UserManagementUserPermissionsDataAccessModule,
    UserManagementUserPermissionsUiModule,
    UserManagementPermissionsDataAccessModule,
    UserManagementGroupsDataAccessModule,
    ClarityModule,
    SharedUiModule,
    UserManagementPasswordPolicyDataAccessModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListUsersComponent },
    ]),
  ],
  declarations: [
    ListUsersComponent,
    CreateUserComponent,
    // ChangeUserStatusComponent,
    UpdateUserComponent,
    UserInformationComponent,
    DeRegisterUserComponent,
    // ViewUserPermissionsComponent,
    // AddPermissionsComponent
  ],
})
export class AdminFeatureUsersModule {}
