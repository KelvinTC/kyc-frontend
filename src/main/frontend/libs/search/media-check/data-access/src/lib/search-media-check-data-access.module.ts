import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromMediaCheck from './+state/media-check.reducer';
import { MediaCheckEffects } from './+state/media-check.effects';
import { MediaCheckFacade } from './+state/media-check.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromMediaCheck.MEDIA_CHECK_FEATURE_KEY,
      fromMediaCheck.reducer
    ),
    EffectsModule.forFeature([MediaCheckEffects]),
  ],
  providers: [MediaCheckFacade],
})
export class SearchMediaCheckDataAccessModule {}
