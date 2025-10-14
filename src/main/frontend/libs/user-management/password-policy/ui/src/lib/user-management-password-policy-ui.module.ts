import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { PasswordPolicyFormComponent } from './password-policy-form/password-policy-form.component';
import { PasswordPolicyFormClientComponent } from './password-policy-form-client/password-policy-form-client.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ClarityModule,
    SharedUiModule,
  ],
  declarations: [
    PasswordPolicyFormComponent,
    PasswordPolicyFormClientComponent
  ],
  exports: [
    PasswordPolicyFormComponent,
    PasswordPolicyFormClientComponent
  ],
})
export class UserManagementPasswordPolicyUiModule {}
