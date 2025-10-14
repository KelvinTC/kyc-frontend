import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store } from '@ngrx/store';

import * as FcbActions from './fcb.actions';
import { FcbEntity } from './fcb.models';
import * as fromFcb from './fcb.reducer';
import * as FcbSelectors from './fcb.selectors';

@Injectable()
export class FcbFacade {
  loaded$ = this.store.pipe(select(FcbSelectors.getFcbLoaded));
  allFcb$ = this.store.pipe(select(FcbSelectors.getAllFcb));
  selectedFcb$ = this.store.pipe(select(FcbSelectors.getSelectedFcb));
  loading$ = this.store.pipe(select(FcbSelectors.getFcbLoadingState));
  totalFcb$ = this.store.pipe(select(FcbSelectors.getTotalFcb));
  btnState$ = this.store.pipe(select(FcbSelectors.getBtnState));

  constructor(private store: Store<fromFcb.FcbPartialState>) {}

  getPaginatedFcb(state: ClrDatagridStateInterface) {
    this.store.dispatch(FcbActions.getPaginatedFcb({ state }));
  }

  getAllFcb() {
    this.store.dispatch(FcbActions.getAllFcb());
  }

  createNewFcb(fcbDetails: FcbEntity) {
    this.store.dispatch(FcbActions.createFcb({fcbDetails}));
  }

  updateFcb(fcbId: string | number, fcbDetails: FcbEntity) {
    this.store.dispatch(FcbActions.updateFcb({fcbId, fcbDetails}));
  }

  getFcbById(fcbId: string | number) {
    this.store.dispatch(FcbActions.getFcbById({fcbId}));
  }

}
