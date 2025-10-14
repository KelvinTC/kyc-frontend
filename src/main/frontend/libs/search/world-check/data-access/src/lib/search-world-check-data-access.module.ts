import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromWorldCheck from './+state/world-check.reducer';
import { WorldCheckEffects } from './+state/world-check.effects';
import { WorldCheckFacade } from './+state/world-check.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromWorldCheck.WORLD_CHECK_FEATURE_KEY,
      fromWorldCheck.reducer
    ),
    EffectsModule.forFeature([WorldCheckEffects]),
  ],
  providers: [WorldCheckFacade],
})
export class SearchWorldCheckDataAccessModule {}
