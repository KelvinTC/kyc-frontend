import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { UserPermissionsListUiComponent } from './user-permissions-list-ui/user-permissions-list-ui.component';
import { UserPermissionsFormComponent } from './user-permissions-form/user-permissions-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    UserPermissionsListUiComponent,
    UserPermissionsFormComponent
  ],
  exports: [
    UserPermissionsListUiComponent,
    UserPermissionsFormComponent
  ],
})
export class UserManagementUserPermissionsUiModule {}
