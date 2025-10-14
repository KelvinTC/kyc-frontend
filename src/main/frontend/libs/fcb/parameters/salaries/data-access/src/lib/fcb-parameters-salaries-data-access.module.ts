import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromSalaries from './+state/salaries.reducer';
import { SalariesEffects } from './+state/salaries.effects';
import { SalariesFacade } from './+state/salaries.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromSalaries.SALARIES_FEATURE_KEY,
      fromSalaries.reducer
    ),
    EffectsModule.forFeature([SalariesEffects]),
  ],
  providers: [SalariesFacade],
})
export class FcbParametersSalariesDataAccessModule {}
