import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbFacade, SearchFcbDataAccessModule } from '@kyc/search/fcb/data-access';
import { FcbParametersEmployerIndustriesDataAccessModule } from '@kyc/fcb/parameters/employer-industries/data-access';
import { FcbParametersLoanPurposesDataAccessModule } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { FcbParametersMaritalStatusesDataAccessModule } from '@kyc/fcb/parameters/marital-statuses/data-access';
import { FcbParametersOccupationClassesDataAccessModule } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { FcbParametersPropertyDensitiesDataAccessModule } from '@kyc/fcb/parameters/property-densities/data-access';
import { FcbParametersPropertyOwnershipsDataAccessModule } from '@kyc/fcb/parameters/property-ownerships/data-access';
import { FcbParametersSalariesDataAccessModule } from '@kyc/fcb/parameters/salaries/data-access';
import { FcbParametersNationalitiesDataAccessModule } from '@kyc/fcb/parameters/nationalities/data-access';
import { FcbParametersSearchPurposesDataAccessModule } from '@kyc/fcb/parameters/search-purposes/data-access';
import { SearchFcbUiModule } from '@kyc/search/fcb/ui';
import { ListFcbComponent } from './list-fcb/list-fcb.component';
import { CreateFcbComponent } from './create-fcb/create-fcb.component';
import { ViewFcbComponent } from './view-fcb/view-fcb.component';
import { FcbResultComponent } from './fcb-result/fcb-result.component';
import { FcbGuard } from './guards/fcb.guard';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    SearchFcbDataAccessModule,
    FcbParametersEmployerIndustriesDataAccessModule,
    FcbParametersLoanPurposesDataAccessModule,
    FcbParametersMaritalStatusesDataAccessModule,
    FcbParametersOccupationClassesDataAccessModule,
    FcbParametersPropertyDensitiesDataAccessModule,
    FcbParametersPropertyOwnershipsDataAccessModule,
    FcbParametersSalariesDataAccessModule,
    FcbParametersNationalitiesDataAccessModule,
    FcbParametersSearchPurposesDataAccessModule,
    SearchFcbUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListFcbComponent },
      { 
        path: ':entityId', 
        component: ViewFcbComponent,
        canActivate: [FcbGuard],
       },
    ]),
  ],
  declarations: [
    ListFcbComponent,
    CreateFcbComponent,
    ViewFcbComponent,
    FcbResultComponent
  ],
  providers: [
    FcbGuard
  ]
})
export class ClientFeatureFbcModule {}
