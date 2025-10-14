import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { RouterModule } from '@angular/router';
import { LoginFormComponent } from './login-form/login-form.component';
import { ResetPasswordFormComponent } from './reset-password-form/reset-password-form.component';
import { ForgotPasswordFormComponent } from './forgot-password-form/forgot-password-form.component';
import { OtpFormComponent } from './otp-form/otp-form.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ClarityModule,
    RouterModule,
  ],
  declarations: [
    LoginFormComponent,
    ResetPasswordFormComponent,
    ForgotPasswordFormComponent,
    OtpFormComponent
  ],
  exports: [
    LoginFormComponent,
    ForgotPasswordFormComponent,
    ResetPasswordFormComponent,
    OtpFormComponent
  ],
})
export class AuthUiModule {}
