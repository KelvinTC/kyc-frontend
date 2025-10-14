import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store } from '@ngrx/store';

import * as KycActions from './kyc.actions';
import { KycEntity } from './kyc.models';
import * as fromKyc from './kyc.reducer';
import * as KycSelectors from './kyc.selectors';

@Injectable()
export class KycFacade {
  loaded$ = this.store.pipe(select(KycSelectors.getKycLoaded));
  allKyc$ = this.store.pipe(select(KycSelectors.getAllKyc));
  selectedKyc$ = this.store.pipe(select(KycSelectors.getSelectedKyc));
  loading$ = this.store.pipe(select(KycSelectors.getKycLoadingState));
  totalKyc$ = this.store.pipe(select(KycSelectors.getTotalKyc));
  btnState$ = this.store.pipe(select(KycSelectors.getBtnState));

  constructor(private store: Store<fromKyc.KycPartialState>) {}

  getPaginatedKyc(state: ClrDatagridStateInterface) {
    this.store.dispatch(KycActions.getPaginatedKyc({ state }));
  }

  getAllKyc() {
    this.store.dispatch(KycActions.getAllKyc());
  }

  createNewKyc(kycDetails: KycEntity) {
    this.store.dispatch(KycActions.createKyc({kycDetails}));
  }

  updateKyc(kycId: string | number, kycDetails: KycEntity) {
    this.store.dispatch(KycActions.updateKyc({kycId, kycDetails}));
  }

  getKycById(kycId: string | number) {
    this.store.dispatch(KycActions.getKycById({kycId}));
  }

}
