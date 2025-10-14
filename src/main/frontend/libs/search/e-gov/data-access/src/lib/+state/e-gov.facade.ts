import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store } from '@ngrx/store';

import * as EGovActions from './e-gov.actions';
import { EGovEntity } from './e-gov.models';
import * as fromEGov from './e-gov.reducer';
import * as EGovSelectors from './e-gov.selectors';

@Injectable()
export class EGovFacade {
  loaded$ = this.store.pipe(select(EGovSelectors.getEGovLoaded));
  allEGov$ = this.store.pipe(select(EGovSelectors.getAllEGov));
  allEGovBatches$ = this.store.pipe(select(EGovSelectors.getAllEGovBatches));
  selectedEGov$ = this.store.pipe(select(EGovSelectors.getSelectedEGov));
  loading$ = this.store.pipe(select(EGovSelectors.getEGovLoadingState));
  totalEGov$ = this.store.pipe(select(EGovSelectors.getTotalEGov));
  totalEGovBatches$ = this.store.pipe(select(EGovSelectors.getTotalEGovBatches));
  btnState$ = this.store.pipe(select(EGovSelectors.getBtnState));

  constructor(private store: Store<fromEGov.EGovPartialState>) {}

  getPaginatedEGov(state: ClrDatagridStateInterface) {
    this.store.dispatch(EGovActions.getPaginatedEGov({ state }));
  }

  getAllEGov() {
    this.store.dispatch(EGovActions.getAllEGov());
  }

  getPaginatedEGovBatches(state: ClrDatagridStateInterface) {
    this.store.dispatch(EGovActions.getPaginatedEGovBatches({ state }));
  }

  createEGov(eGovDetails: string) {
    this.store.dispatch(EGovActions.createEGov({eGovDetails}));
  }

  createEGovCollection(eGovDetails: string[]) {
    this.store.dispatch(EGovActions.createEGovCollection({eGovDetails}));
  }

  updateEGov(eGovId: string | number, eGovDetails: EGovEntity) {
    this.store.dispatch(EGovActions.updateEGov({eGovId, eGovDetails}));
  }

  getEGovById(eGovId: string | number) {
    this.store.dispatch(EGovActions.getEGovById({eGovId}));
  }

  createEGovByFile(context: FormData) {
    this.store.dispatch(
      EGovActions.createEGovByFile(context)
    );
  }

}
