import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PortalContainerComponent } from './components/portal-container/portal-container.component';
import { ClarityModule } from '@clr/angular';
import { CdsModule } from '@cds/angular';
import { AuthDataAccessModule } from '@kyc/auth/data-access';
import { AuthGuard } from './guards/auth.guard';
import {
  UserManagementUsersDataAccessModule,
  UserProfileResolverService,
} from '@kyc/user-management/users/data-access';
import '@cds/core/icon/register.js';
import { ClarityIcons, userIcon, bankIcon, homeIcon, bellIcon, calendarIcon, cogIcon, gridViewIcon, briefcaseIcon, plusIcon, refreshIcon, shuffleIcon, employeeGroupIcon, fileGroupIcon, employeeIcon, worldIcon, copyIcon, dollarBillIcon, infoCircleIcon, uploadIcon, downloadIcon, printerIcon, detailsIcon, eyeIcon, lineChartIcon } from '@cds/core/icon';

ClarityIcons.addIcons(userIcon, bankIcon, homeIcon, bellIcon, calendarIcon, cogIcon, gridViewIcon, briefcaseIcon, plusIcon, refreshIcon, shuffleIcon, employeeGroupIcon, fileGroupIcon, employeeIcon, worldIcon, copyIcon, dollarBillIcon, infoCircleIcon, uploadIcon, downloadIcon, printerIcon, detailsIcon, eyeIcon, lineChartIcon);

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    CdsModule,
    AuthDataAccessModule,
    UserManagementUsersDataAccessModule,
    RouterModule.forChild([
      {
        path: '',
        component: PortalContainerComponent,
        canActivate: [AuthGuard],
        resolve: { userDetails: UserProfileResolverService },
        children: [
          { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
          {
            path: 'dashboard',
            loadChildren: () =>
              import('@kyc/client/feature-dashboard').then(
                (module) => module.ClientFeatureDashboardModule
              ),
          },
          {
            path: 'my-account',
            loadChildren: () =>
              import('@kyc/client/feature-my-account').then(
                (module) => module.ClientFeatureMyAccountModule
              ),
          },
          {
            path: 'e-gov',
            loadChildren: () =>
              import('@kyc/client/feature-e-gov').then(
                (module) => module.ClientFeatureEGovModule
              ),
          },
          {
            path: 'fcb',
            loadChildren: () =>
              import('@kyc/client/feature-fbc').then(
                (module) => module.ClientFeatureFbcModule
              ),
          },
          {
            path: 'world-check',
            loadChildren: () =>
              import('@kyc/client/feature-world-check').then(
                (module) => module.ClientFeatureWorldCheckModule
              ),
          },
          // {
          //   path: 'passport-check',
          //   loadChildren: () =>
          //     import('@kyc/client/feature-passport-check').then(
          //       (module) => module.ClientFeaturePassportCheckModule
          //     ),
          // },
          // {
          //   path: 'audit-trail',
          //   loadChildren: () =>
          //     import('@kyc/client/feature-audit-trail').then(
          //       (module) => module.ClientFeatureAuditTrailModule
          //     ),
          // }
        ],
      },
      {
        path: 'admin',
        loadChildren: () =>
          import('@kyc/admin/feature-shell').then(
            (module) => module.AdminFeatureShellModule
          ),
      },
      {
        path: 'auth',
        loadChildren: () =>
          import('@kyc/client/feature-auth').then(
            (module) => module.ClientFeatureAuthModule
          ),
      },
    ]),
  ],
  declarations: [
    PortalContainerComponent
  ],
})
export class ClientFeatureShellModule {}
