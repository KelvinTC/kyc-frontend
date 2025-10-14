import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ForgotPasswordFeatureComponent } from './forgot-password-feature/forgot-password-feature.component';
import { ResetPasswordFeatureComponent } from './reset-password-feature/reset-password-feature.component';
import { LoginFeatureComponent } from './login-feature/login-feature.component';
import { ClarityModule } from '@clr/angular';
import { AuthDataAccessModule } from '@kyc/auth/data-access';
import { AuthUiModule } from '@kyc/auth/ui';
import { OtpFeatureComponent } from './otp-feature/otp-feature.component';
import { UserManagementUsersDataAccessModule } from '@kyc/user-management/users/data-access';
import { UserManagementPasswordPolicyDataAccessModule } from '@kyc/user-management/password-policy/data-access';

@NgModule({
  imports: [
    CommonModule,
    AuthUiModule,
    AuthDataAccessModule,
    ClarityModule,
    UserManagementUsersDataAccessModule,
    UserManagementPasswordPolicyDataAccessModule,
    RouterModule.forChild([
      { path: 'login', component: LoginFeatureComponent },
      { path: '2-factor', component: OtpFeatureComponent },
      { path: 'forgot-password', component: ForgotPasswordFeatureComponent },
      { path: 'reset-password', component: ResetPasswordFeatureComponent },
    ]),
  ],
  declarations: [
    ForgotPasswordFeatureComponent,
    ResetPasswordFeatureComponent,
    LoginFeatureComponent,
    OtpFeatureComponent
  ],
})
export class AdminFeatureAuthModule {}
