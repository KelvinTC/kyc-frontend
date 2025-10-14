import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromEmployerIndustries from './+state/employer-industries.reducer';
import { EmployerIndustriesEffects } from './+state/employer-industries.effects';
import { EmployerIndustriesFacade } from './+state/employer-industries.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromEmployerIndustries.EMPLOYER_INDUSTRIES_FEATURE_KEY,
      fromEmployerIndustries.reducer
    ),
    EffectsModule.forFeature([EmployerIndustriesEffects]),
  ],
  providers: [EmployerIndustriesFacade],
})
export class FcbParametersEmployerIndustriesDataAccessModule {}
