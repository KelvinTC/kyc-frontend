import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersLoanPurposesDataAccessModule } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { FcbParametersLoanPurposesUiModule } from '@kyc/fcb/parameters/loan-purposes/ui';
import { ListLoanPurposesComponent } from './list-loan-purposes/list-loan-purposes.component';
import { CreateLoanPurposeComponent } from './create-loan-purpose/create-loan-purpose.component';
import { UpdateLoanPurposeComponent } from './update-loan-purpose/update-loan-purpose.component';
import { DeleteLoanPurposeComponent } from './delete-loan-purpose/delete-loan-purpose.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersLoanPurposesDataAccessModule,
    FcbParametersLoanPurposesUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListLoanPurposesComponent },
    ]),
  ],
  declarations: [
    ListLoanPurposesComponent,
    CreateLoanPurposeComponent,
    UpdateLoanPurposeComponent,
    DeleteLoanPurposeComponent
  ],
})
export class AdminFeatureLoanPurposesModule {}
