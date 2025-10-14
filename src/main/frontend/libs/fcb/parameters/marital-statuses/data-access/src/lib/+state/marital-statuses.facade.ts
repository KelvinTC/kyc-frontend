import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as MaritalStatusesActions from './marital-statuses.actions';
import * as MaritalStatusesFeature from './marital-statuses.reducer';
import * as MaritalStatusesSelectors from './marital-statuses.selectors';

@Injectable()
export class MaritalStatusesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(MaritalStatusesSelectors.getMaritalStatusesLoaded)
  );
  allMaritalStatuses$ = this.store.pipe(
    select(MaritalStatusesSelectors.getAllMaritalStatuses)
  );
  selectedMaritalStatuses$ = this.store.pipe(
    select(MaritalStatusesSelectors.getSelected)
  );

  constructor(private readonly store: Store) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(MaritalStatusesActions.init());
  }
}
