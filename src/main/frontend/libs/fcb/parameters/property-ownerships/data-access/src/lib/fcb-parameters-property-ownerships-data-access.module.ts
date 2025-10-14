import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromPropertyOwnerships from './+state/property-ownerships.reducer';
import { PropertyOwnershipsEffects } from './+state/property-ownerships.effects';
import { PropertyOwnershipsFacade } from './+state/property-ownerships.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromPropertyOwnerships.PROPERTY_OWNERSHIPS_FEATURE_KEY,
      fromPropertyOwnerships.reducer
    ),
    EffectsModule.forFeature([PropertyOwnershipsEffects]),
  ],
  providers: [PropertyOwnershipsFacade],
})
export class FcbParametersPropertyOwnershipsDataAccessModule {}
