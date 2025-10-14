import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListTenantsUiComponent } from './list-tenants-ui/list-tenants-ui.component';
import { TenantFormComponent } from './tenant-form/tenant-form.component';
import { TenantDetailsComponent } from './tenant-details/tenant-details.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { DeactivateTenantFormComponent } from './deactivate-tenant-form/deactivate-tenant-form.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ClarityModule,
    SharedUiModule,
  ],
  declarations: [
    ListTenantsUiComponent,
    TenantFormComponent,
    TenantDetailsComponent,
    DeactivateTenantFormComponent
  ],
  exports: [
    ListTenantsUiComponent,
    TenantFormComponent,
    TenantDetailsComponent,
    DeactivateTenantFormComponent
  ],
})
export class UserManagementTenantsUiModule {}
