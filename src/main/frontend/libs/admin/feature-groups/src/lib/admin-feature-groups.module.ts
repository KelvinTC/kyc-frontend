import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { ListComponent } from './list/list.component';
import { CreateGroupComponent } from './create-group/create-group.component';
import { UpdateGroupComponent } from './update-group/update-group.component';
import { DeleteGroupComponent } from './delete-group/delete-group.component';
import { UserManagementGroupsDataAccessModule } from '@kyc/user-management/groups/data-access';
import { UserManagementGroupsUiModule } from '@kyc/user-management/groups/ui';
import { UserManagementGroupPermissionsDataAccessModule } from '@kyc/user-management/group-permissions/data-access';
import { UserManagementGroupPermissionsUiModule } from '@kyc/user-management/group-permissions/ui';
import { UserManagementPermissionsDataAccessModule } from '@kyc/user-management/permissions/data-access';
import { SharedUiModule } from '@kyc/shared/ui';
import { ViewPermisiionsComponent } from './view-permisiions/view-permisiions.component';
import { AddPermissionsComponent } from './add-permissions/add-permissions.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    UserManagementGroupsUiModule,
    UserManagementGroupsDataAccessModule,
    UserManagementGroupPermissionsDataAccessModule,
    UserManagementGroupPermissionsUiModule,
    UserManagementPermissionsDataAccessModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListComponent },
    ]),
  ],
  declarations: [
    ListComponent,
    CreateGroupComponent,
    UpdateGroupComponent,
    DeleteGroupComponent,
    ViewPermisiionsComponent,
    AddPermissionsComponent
  ],
})
export class AdminFeatureGroupsModule {}
