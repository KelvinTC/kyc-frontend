import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as SalariesActions from './salaries.actions';
import { SalariesEntity } from './salaries.models';
import * as SalariesFeature from './salaries.reducer';
import * as SalariesSelectors from './salaries.selectors';

@Injectable()
export class SalariesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(SalariesSelectors.getSalariesLoaded)
  );
  allSalaries$ = this.store.pipe(
    select(SalariesSelectors.getAllSalaries)
  );
  selectedSalaries$ = this.store.pipe(
    select(SalariesSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(SalariesSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(SalariesSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(SalariesSelectors.getBtnState)
  );

  constructor(private readonly store: Store<SalariesFeature.SalariesPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(SalariesActions.init());
  }

  createEntity(entityDetails: SalariesEntity) {
    this.store.dispatch(SalariesActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: SalariesEntity) {
    this.store.dispatch(SalariesActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(SalariesActions.deleteEntity({entityId}));
  }
}
