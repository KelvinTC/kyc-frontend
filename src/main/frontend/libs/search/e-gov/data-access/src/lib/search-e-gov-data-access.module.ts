import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromEGov from './+state/e-gov.reducer';
import { EGovEffects } from './+state/e-gov.effects';
import { EGovFacade } from './+state/e-gov.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(fromEGov.E_GOV_FEATURE_KEY, fromEGov.reducer),
    EffectsModule.forFeature([EGovEffects]),
  ],
  providers: [EGovFacade],
})
export class SearchEGovDataAccessModule {}
