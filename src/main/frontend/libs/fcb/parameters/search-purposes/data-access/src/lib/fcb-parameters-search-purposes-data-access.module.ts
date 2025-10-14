import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromSearchPurposes from './+state/search-purposes.reducer';
import { SearchPurposesEffects } from './+state/search-purposes.effects';
import { SearchPurposesFacade } from './+state/search-purposes.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromSearchPurposes.SEARCH_PURPOSES_FEATURE_KEY,
      fromSearchPurposes.reducer
    ),
    EffectsModule.forFeature([SearchPurposesEffects]),
  ],
  providers: [SearchPurposesFacade],
})
export class FcbParametersSearchPurposesDataAccessModule {}
