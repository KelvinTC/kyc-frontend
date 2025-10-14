import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { ListComponent } from './list/list.component';
import { UpdatePermissionComponent } from './update-permission/update-permission.component';
import { UserManagementPermissionsDataAccessModule } from '@kyc/user-management/permissions/data-access';
import { UserManagementPermissionsUiModule } from '@kyc/user-management/permissions/ui';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    UserManagementPermissionsDataAccessModule,
    UserManagementPermissionsUiModule,

    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListComponent },
    ]),
  ],
  declarations: [
    ListComponent,
    UpdatePermissionComponent
  ],
})
export class AdminFeaturePermissionsModule {}
