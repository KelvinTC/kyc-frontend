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
import { ClarityIcons, userIcon, bankIcon, homeIcon, bellIcon, calendarIcon, cogIcon, plusIcon, refreshIcon, employeeGroupIcon, lockIcon, shoppingCartIcon, usersIcon, copyIcon } from '@cds/core/icon';

ClarityIcons.addIcons(userIcon, bankIcon, homeIcon, bellIcon, calendarIcon, cogIcon, plusIcon, refreshIcon, employeeGroupIcon, lockIcon, shoppingCartIcon, usersIcon, copyIcon);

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
              import('@kyc/admin/feature-dashboard').then(
                (module) => module.AdminFeatureDashboardModule
              ),
          },
          {
            path: 'user-management',
            loadChildren: () =>
                  import('@kyc/admin/feature-user-settings').then(
                    (module) => module.AdminFeatureUserSettingsModule
                  ),
          },
          {
            path: 'fcb/parameters/employer-industries',
            loadChildren: () =>
                  import('@kyc/admin/feature-employer-industries').then(
                    (module) => module.AdminFeatureEmployerIndustriesModule
                  ),
          },
          {
            path: 'fcb/parameters/loan-purposes',
            loadChildren: () =>
                  import('@kyc/admin/feature-loan-purposes').then(
                    (module) => module.AdminFeatureLoanPurposesModule
                  ),
          },
          {
            path: 'fcb/parameters/nationalities',
            loadChildren: () =>
                  import('@kyc/admin/feature-nationalities').then(
                    (module) => module.AdminFeatureNationalitiesModule
                  ),
          },
          {
            path: 'fcb/parameters/occupation-classes',
            loadChildren: () =>
                  import('@kyc/admin/feature-occuption-classes').then(
                    (module) => module.AdminFeatureOccuptionClassesModule
                  ),
          },
          {
            path: 'fcb/parameters/property-densities',
            loadChildren: () =>
                  import('@kyc/admin/feature-property-densities').then(
                    (module) => module.AdminFeaturePropertyDensitiesModule
                  ),
          },
          {
            path: 'fcb/parameters/property-ownerships',
            loadChildren: () =>
                  import('@kyc/admin/feature-property-ownerships').then(
                    (module) => module.AdminFeaturePropertyOwnershipsModule
                  ),
          },
          {
            path: 'fcb/parameters/salaries',
            loadChildren: () =>
                  import('@kyc/admin/feature-salaries').then(
                    (module) => module.AdminFeatureSalariesModule
                  ),
          },
          {
            path: 'fcb/parameters/search-purposes',
            loadChildren: () =>
                  import('@kyc/admin/feature-search-purposes').then(
                    (module) => module.AdminFeatureSearchPurposesModule
                  ),
          },
          {
            path: 'my-account',
            loadChildren: () =>
              import('@kyc/admin/feature-my-account').then(
                (module) => module.AdminFeatureMyAccountModule
              ),
          },
          // {
          //   path: 'audit-trail',
          //   loadChildren: () =>
          //     import('@kyc/admin/feature-audit-trail').then(
          //       (module) => module.AdminFeatureAuditTrailModule
          //     ),
          // },
        ],
      },
      {
        path: 'auth',
        loadChildren: () =>
          import('@kyc/admin/feature-auth').then(
            (module) => module.AdminFeatureAuthModule
          ),
      },
    ]),
  ],
  declarations: [
    PortalContainerComponent
  ],
})
export class AdminFeatureShellModule {}
