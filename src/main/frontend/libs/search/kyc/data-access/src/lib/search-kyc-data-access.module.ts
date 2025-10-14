import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromKyc from './+state/kyc.reducer';
import { KycEffects } from './+state/kyc.effects';
import { KycFacade } from './+state/kyc.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(fromKyc.KYC_FEATURE_KEY, fromKyc.reducer),
    EffectsModule.forFeature([KycEffects]),
  ],
  providers: [KycFacade],
})
export class SearchKycDataAccessModule {}
