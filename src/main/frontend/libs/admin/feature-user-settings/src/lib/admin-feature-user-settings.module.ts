import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { ListComponent } from './list/list.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    RouterModule.forChild([
      { path: '', 
      component: ListComponent,
      children: [
        { path: '', redirectTo: 'users', pathMatch: 'full' },
        {
          path: 'users',
          loadChildren: () =>
            import('@kyc/admin/feature-users').then(
              (module) => module.AdminFeatureUsersModule
            ),
        },
        // {
        //   path: 'permissions',
        //   loadChildren: () =>
        //     import('@kyc/admin/feature-permissions').then(
        //       (module) => module.AdminFeaturePermissionsModule
        //     ),
        // },
        // {
        //   path: 'groups',
        //   loadChildren: () =>
        //     import('@kyc/admin/feature-groups').then(
        //       (module) => module.AdminFeatureGroupsModule
        //     ),
        // },
        {
          path: 'cost-centres',
          loadChildren: () =>
            import('@kyc/admin/feature-tenants').then(
              (module) => module.AdminFeatureTenantsModule
            ),
        },
        // {
        //   path: 'password-policy',
        //   loadChildren: () =>
        //     import('@kyc/admin/feature-password-policy').then(
        //       (module) => module.AdminFeaturePasswordPolicyModule
        //     ),
        // },
      ]
     },
    ]),
  ],
  declarations: [ListComponent],
})
export class AdminFeatureUserSettingsModule {}
