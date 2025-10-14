import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as PropertyDensitiesActions from './property-densities.actions';
import { PropertyDensitiesEntity } from './property-densities.models';
import * as PropertyDensitiesFeature from './property-densities.reducer';
import * as PropertyDensitiesSelectors from './property-densities.selectors';

@Injectable()
export class PropertyDensitiesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(PropertyDensitiesSelectors.getPropertyDensitiesLoaded)
  );
  allPropertyDensities$ = this.store.pipe(
    select(PropertyDensitiesSelectors.getAllPropertyDensities)
  );
  selectedPropertyDensities$ = this.store.pipe(
    select(PropertyDensitiesSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(PropertyDensitiesSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(PropertyDensitiesSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(PropertyDensitiesSelectors.getBtnState)
  );

  constructor(private readonly store: Store<PropertyDensitiesFeature.PropertyDensitiesPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(PropertyDensitiesActions.init());
  }

  createEntity(entityDetails: PropertyDensitiesEntity) {
    this.store.dispatch(PropertyDensitiesActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: PropertyDensitiesEntity) {
    this.store.dispatch(PropertyDensitiesActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(PropertyDensitiesActions.deleteEntity({entityId}));
  }
}
