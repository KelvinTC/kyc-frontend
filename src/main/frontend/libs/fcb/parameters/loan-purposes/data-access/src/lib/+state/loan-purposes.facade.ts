import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as LoanPurposesActions from './loan-purposes.actions';
import { LoanPurposesEntity } from './loan-purposes.models';
import * as LoanPurposesFeature from './loan-purposes.reducer';
import * as LoanPurposesSelectors from './loan-purposes.selectors';

@Injectable()
export class LoanPurposesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(LoanPurposesSelectors.getLoanPurposesLoaded)
  );
  allLoanPurposes$ = this.store.pipe(
    select(LoanPurposesSelectors.getAllLoanPurposes)
  );
  selectedLoanPurposes$ = this.store.pipe(
    select(LoanPurposesSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(LoanPurposesSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(LoanPurposesSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(LoanPurposesSelectors.getBtnState)
  );

  constructor(private readonly store: Store<LoanPurposesFeature.LoanPurposesPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(LoanPurposesActions.init());
  }

  createEntity(entityDetails: LoanPurposesEntity) {
    this.store.dispatch(LoanPurposesActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: LoanPurposesEntity) {
    this.store.dispatch(LoanPurposesActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(LoanPurposesActions.deleteEntity({entityId}));
  }
}
