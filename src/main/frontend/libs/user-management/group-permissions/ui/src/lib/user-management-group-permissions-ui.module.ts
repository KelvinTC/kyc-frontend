import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroupPermissionsListUiComponent } from './group-permissions-list-ui/group-permissions-list-ui.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { GroupPermissionsFormComponent } from './group-permissions-form/group-permissions-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    GroupPermissionsListUiComponent,
    GroupPermissionsFormComponent
  ],
  exports: [
    GroupPermissionsListUiComponent,
    GroupPermissionsFormComponent
  ],
})
export class UserManagementGroupPermissionsUiModule {}
