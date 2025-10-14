import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromNationalities from './+state/nationalities.reducer';
import { NationalitiesEffects } from './+state/nationalities.effects';
import { NationalitiesFacade } from './+state/nationalities.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromNationalities.NATIONALITIES_FEATURE_KEY,
      fromNationalities.reducer
    ),
    EffectsModule.forFeature([NationalitiesEffects]),
  ],
  providers: [NationalitiesFacade],
})
export class FcbParametersNationalitiesDataAccessModule {}
