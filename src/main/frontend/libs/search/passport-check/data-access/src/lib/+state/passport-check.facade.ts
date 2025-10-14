import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store } from '@ngrx/store';

import * as PassportCheckActions from './passport-check.actions';
import { PassportCheckEntity } from './passport-check.models';
import * as fromPassportCheck from './passport-check.reducer';
import * as PassportCheckSelectors from './passport-check.selectors';

@Injectable()
export class PassportCheckFacade {
  loaded$ = this.store.pipe(select(PassportCheckSelectors.getPassportCheckLoaded));
  allPassportCheck$ = this.store.pipe(select(PassportCheckSelectors.getAllPassportCheck));
  selectedPassportCheck$ = this.store.pipe(select(PassportCheckSelectors.getSelectedPassportCheck));
  loading$ = this.store.pipe(select(PassportCheckSelectors.getPassportCheckLoadingState));
  totalPassportCheck$ = this.store.pipe(select(PassportCheckSelectors.getTotalPassportCheck));
  btnState$ = this.store.pipe(select(PassportCheckSelectors.getBtnState));

  constructor(private store: Store<fromPassportCheck.PassportCheckPartialState>) {}

  getPaginatedPassportCheck(state: ClrDatagridStateInterface) {
    this.store.dispatch(PassportCheckActions.getPaginatedPassportCheck({ state }));
  }

  getAllPassportCheck() {
    this.store.dispatch(PassportCheckActions.getAllPassportCheck());
  }

  createPassportCheck(passportCheckDetails: PassportCheckEntity) {
    this.store.dispatch(PassportCheckActions.createPassportCheck({passportCheckDetails}));
  }

  validatePassport(passportCheckId: string | number, valid: boolean) {
    this.store.dispatch(PassportCheckActions.validatePassport({passportCheckId,valid}));
  }

}
