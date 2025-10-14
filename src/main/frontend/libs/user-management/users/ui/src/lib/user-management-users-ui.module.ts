import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { ListUsersUiComponent } from './list-users-ui/list-users-ui.component';
import { UserInformationFormComponent } from './user-information-form/user-information-form.component';
import { UserDetailsComponent } from './user-details/user-details.component';
import { UserFormComponent } from './user-form/user-form.component';
import { SharedUiModule } from '@kyc/shared/ui';
import { AdminCreateUserFromComponent } from './admin-create-user-from/admin-create-user-from.component';
import { AdminCreateTenantUserComponent } from './admin-create-tenant-user/admin-create-tenant-user.component';
import { PasswordFormUiComponent } from './password-form-ui/password-form-ui.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ClarityModule,
    SharedUiModule,
  ],
  declarations: [
    ListUsersUiComponent,
    UserInformationFormComponent,
    UserDetailsComponent,
    UserFormComponent,
    AdminCreateUserFromComponent,
    AdminCreateTenantUserComponent,
    PasswordFormUiComponent
  ],
  exports: [
    ListUsersUiComponent,
    UserInformationFormComponent,
    UserDetailsComponent,
    UserFormComponent,
    AdminCreateUserFromComponent,
    AdminCreateTenantUserComponent,
    PasswordFormUiComponent
  ],
})
export class UserManagementUsersUiModule {}
