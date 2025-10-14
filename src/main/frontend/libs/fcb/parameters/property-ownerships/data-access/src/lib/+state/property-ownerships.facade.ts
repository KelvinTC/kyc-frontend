import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as PropertyOwnershipsActions from './property-ownerships.actions';
import { PropertyOwnershipsEntity } from './property-ownerships.models';
import * as PropertyOwnershipsFeature from './property-ownerships.reducer';
import * as PropertyOwnershipsSelectors from './property-ownerships.selectors';

@Injectable()
export class PropertyOwnershipsFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(PropertyOwnershipsSelectors.getPropertyOwnershipsLoaded)
  );
  allPropertyOwnerships$ = this.store.pipe(
    select(PropertyOwnershipsSelectors.getAllPropertyOwnerships)
  );
  selectedPropertyOwnerships$ = this.store.pipe(
    select(PropertyOwnershipsSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(PropertyOwnershipsSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(PropertyOwnershipsSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(PropertyOwnershipsSelectors.getBtnState)
  );

  constructor(private readonly store: Store<PropertyOwnershipsFeature.PropertyOwnershipsPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(PropertyOwnershipsActions.init());
  }

  createEntity(entityDetails: PropertyOwnershipsEntity) {
    this.store.dispatch(PropertyOwnershipsActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: PropertyOwnershipsEntity) {
    this.store.dispatch(PropertyOwnershipsActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(PropertyOwnershipsActions.deleteEntity({entityId}));
  }
}
