import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PermissionsFromComponent } from './permissions-from/permissions-from.component';
import { PermissionsListUiComponent } from './permissions-list-ui/permissions-list-ui.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { PermissionsListUiClientComponent } from './permissions-list-ui-client/permissions-list-ui-client.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    PermissionsFromComponent,
    PermissionsListUiComponent,
    PermissionsListUiClientComponent
  ],
  exports: [
    PermissionsFromComponent,
    PermissionsListUiComponent,
    PermissionsListUiClientComponent
  ],
})
export class UserManagementPermissionsUiModule {}
