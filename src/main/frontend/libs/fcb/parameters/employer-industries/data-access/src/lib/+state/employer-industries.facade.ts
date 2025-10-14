import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as EmployerIndustriesActions from './employer-industries.actions';
import { EmployerIndustriesEntity } from './employer-industries.models';
import * as EmployerIndustriesFeature from './employer-industries.reducer';
import * as EmployerIndustriesSelectors from './employer-industries.selectors';

@Injectable()
export class EmployerIndustriesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(EmployerIndustriesSelectors.getEmployerIndustriesLoaded)
  );
  allEmployerIndustries$ = this.store.pipe(
    select(EmployerIndustriesSelectors.getAllEmployerIndustries)
  );
  selectedEmployerIndustries$ = this.store.pipe(
    select(EmployerIndustriesSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(EmployerIndustriesSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(EmployerIndustriesSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(EmployerIndustriesSelectors.getBtnState)
  );

  constructor(private readonly store: Store<EmployerIndustriesFeature.EmployerIndustriesPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(EmployerIndustriesActions.init());
  }

  createEntity(entityDetails: EmployerIndustriesEntity) {
    this.store.dispatch(EmployerIndustriesActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: EmployerIndustriesEntity) {
    this.store.dispatch(EmployerIndustriesActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(EmployerIndustriesActions.deleteEntity({entityId}));
  }
}
