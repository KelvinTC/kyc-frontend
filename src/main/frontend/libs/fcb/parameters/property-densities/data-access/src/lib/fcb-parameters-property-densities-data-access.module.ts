import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromPropertyDensities from './+state/property-densities.reducer';
import { PropertyDensitiesEffects } from './+state/property-densities.effects';
import { PropertyDensitiesFacade } from './+state/property-densities.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromPropertyDensities.PROPERTY_DENSITIES_FEATURE_KEY,
      fromPropertyDensities.reducer
    ),
    EffectsModule.forFeature([PropertyDensitiesEffects]),
  ],
  providers: [PropertyDensitiesFacade],
})
export class FcbParametersPropertyDensitiesDataAccessModule {}
