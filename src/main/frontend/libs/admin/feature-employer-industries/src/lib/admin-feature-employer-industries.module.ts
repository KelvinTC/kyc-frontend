import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersEmployerIndustriesDataAccessModule } from '@kyc/fcb/parameters/employer-industries/data-access';
import { FcbParametersEmployerIndustriesUiModule } from '@kyc/fcb/parameters/employer-industries/ui';
import { ListEmployerIndustriesComponent } from './list-employer-industries/list-employer-industries.component';
import { CreateEmployerIndustryComponent } from './create-employer-industry/create-employer-industry.component';
import { UpdateEmployerIndustryComponent } from './update-employer-industry/update-employer-industry.component';
import { DeleteEmployerIndustryComponent } from './delete-employer-industry/delete-employer-industry.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersEmployerIndustriesDataAccessModule,
    FcbParametersEmployerIndustriesUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListEmployerIndustriesComponent },
    ]),
  ],
  declarations: [
    ListEmployerIndustriesComponent,
    CreateEmployerIndustryComponent,
    UpdateEmployerIndustryComponent,
    DeleteEmployerIndustryComponent
  ],
})
export class AdminFeatureEmployerIndustriesModule {}
