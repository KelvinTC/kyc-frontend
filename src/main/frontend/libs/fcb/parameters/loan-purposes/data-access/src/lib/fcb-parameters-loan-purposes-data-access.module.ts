import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromLoanPurposes from './+state/loan-purposes.reducer';
import { LoanPurposesEffects } from './+state/loan-purposes.effects';
import { LoanPurposesFacade } from './+state/loan-purposes.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromLoanPurposes.LOAN_PURPOSES_FEATURE_KEY,
      fromLoanPurposes.reducer
    ),
    EffectsModule.forFeature([LoanPurposesEffects]),
  ],
  providers: [LoanPurposesFacade],
})
export class FcbParametersLoanPurposesDataAccessModule {}
