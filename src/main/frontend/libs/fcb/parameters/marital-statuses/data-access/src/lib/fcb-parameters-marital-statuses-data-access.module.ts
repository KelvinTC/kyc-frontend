import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromMaritalStatuses from './+state/marital-statuses.reducer';
import { MaritalStatusesEffects } from './+state/marital-statuses.effects';
import { MaritalStatusesFacade } from './+state/marital-statuses.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromMaritalStatuses.MARITAL_STATUSES_FEATURE_KEY,
      fromMaritalStatuses.reducer
    ),
    EffectsModule.forFeature([MaritalStatusesEffects]),
  ],
  providers: [MaritalStatusesFacade],
})
export class FcbParametersMaritalStatusesDataAccessModule {}
