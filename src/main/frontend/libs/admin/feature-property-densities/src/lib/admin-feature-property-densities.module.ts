import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersPropertyDensitiesDataAccessModule } from '@kyc/fcb/parameters/property-densities/data-access';
import { FcbParametersPropertyDensitiesUiModule } from '@kyc/fcb/parameters/property-densities/ui';
import { ListPropertyDensitiesComponent } from './list-property-densities/list-property-densities.component';
import { CreatePropertyDensityComponent } from './create-property-density/create-property-density.component';
import { UpdatePropertyDensityComponent } from './update-property-density/update-property-density.component';
import { DeletePropertyDensityComponent } from './delete-property-density/delete-property-density.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersPropertyDensitiesDataAccessModule,
    FcbParametersPropertyDensitiesUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListPropertyDensitiesComponent },
    ]),
  ],
  declarations: [
    ListPropertyDensitiesComponent,
    CreatePropertyDensityComponent,
    UpdatePropertyDensityComponent,
    DeletePropertyDensityComponent
  ],
})
export class AdminFeaturePropertyDensitiesModule {}
