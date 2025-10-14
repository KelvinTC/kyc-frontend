import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromPassportCheck from './+state/passport-check.reducer';
import { PassportCheckEffects } from './+state/passport-check.effects';
import { PassportCheckFacade } from './+state/passport-check.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromPassportCheck.PASSPORT_CHECK_FEATURE_KEY,
      fromPassportCheck.reducer
    ),
    EffectsModule.forFeature([PassportCheckEffects]),
  ],
  providers: [PassportCheckFacade],
})
export class SearchPassportCheckDataAccessModule {}
