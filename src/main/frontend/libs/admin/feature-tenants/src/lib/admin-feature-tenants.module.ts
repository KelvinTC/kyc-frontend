import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { ListComponent } from './list/list.component';
import { UserManagementUsersDataAccessModule } from '@kyc/user-management/users/data-access';
import { UserManagementUsersUiModule } from '@kyc/user-management/users/ui';
import { UserManagementUserPermissionsDataAccessModule } from '@kyc/user-management/user-permissions/data-access';
import { UserManagementPermissionsDataAccessModule } from '@kyc/user-management/permissions/data-access';
import { UserManagementUserPermissionsUiModule } from '@kyc/user-management/user-permissions/ui';
import { UserManagementGroupsDataAccessModule } from '@kyc/user-management/groups/data-access';
import { UserManagementPasswordPolicyDataAccessModule } from '@kyc/user-management/password-policy/data-access';
import { SharedUiModule } from '@kyc/shared/ui';
import { UserManagementTenantsDataAccessModule } from '@kyc/user-management/tenants/data-access';
import { UserManagementTenantsUiModule } from '@kyc/user-management/tenants/ui';
import { CreateTenantComponent } from './create-tenant/create-tenant.component';
import { UpdateTenantComponent } from './update-tenant/update-tenant.component';
import { CreateTenantUserComponent } from './create-tenant-user/create-tenant-user.component';
import { ActivateTenantComponent } from './activate-tenant/activate-tenant.component';
import { DeactivateTenantComponent } from './deactivate-tenant/deactivate-tenant.component';

@NgModule({
  imports: [
    CommonModule,
    UserManagementUsersUiModule,
    UserManagementUsersDataAccessModule,
    UserManagementUserPermissionsDataAccessModule,
    UserManagementUserPermissionsUiModule,
    UserManagementPermissionsDataAccessModule,
    UserManagementGroupsDataAccessModule,
    UserManagementTenantsDataAccessModule,
    UserManagementTenantsUiModule,
    ClarityModule,
    SharedUiModule,
    UserManagementPasswordPolicyDataAccessModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListComponent },
    ]),
  ],
  declarations: [
    ListComponent,
    CreateTenantComponent,
    UpdateTenantComponent,
    CreateTenantUserComponent,
    ActivateTenantComponent,
    DeactivateTenantComponent
  ],
})
export class AdminFeatureTenantsModule {}
