import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromFcb from './+state/fcb.reducer';
import { FcbEffects } from './+state/fcb.effects';
import { FcbFacade } from './+state/fcb.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(fromFcb.FCB_FEATURE_KEY, fromFcb.reducer),
    EffectsModule.forFeature([FcbEffects]),
  ],
  providers: [FcbFacade],
})
export class SearchFcbDataAccessModule {}
