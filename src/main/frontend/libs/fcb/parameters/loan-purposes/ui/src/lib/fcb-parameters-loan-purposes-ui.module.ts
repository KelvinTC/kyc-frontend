import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { LoanPurposesListUiComponent } from './loan-purposes-list-ui/loan-purposes-list-ui.component';
import { LoanPurposeFormComponent } from './loan-purpose-form/loan-purpose-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    LoanPurposesListUiComponent,
    LoanPurposeFormComponent
  ],
  exports: [
    LoanPurposesListUiComponent,
    LoanPurposeFormComponent
  ],
})
export class FcbParametersLoanPurposesUiModule {}
