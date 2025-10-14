import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as NationalitiesActions from './nationalities.actions';
import { NationalitiesEntity } from './nationalities.models';
import * as NationalitiesFeature from './nationalities.reducer';
import * as NationalitiesSelectors from './nationalities.selectors';

@Injectable()
export class NationalitiesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(NationalitiesSelectors.getNationalitiesLoaded)
  );
  allNationalities$ = this.store.pipe(
    select(NationalitiesSelectors.getAllNationalities)
  );
  selectedNationalities$ = this.store.pipe(
    select(NationalitiesSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(NationalitiesSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(NationalitiesSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(NationalitiesSelectors.getBtnState)
  );

  constructor(private readonly store: Store<NationalitiesFeature.NationalitiesPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(NationalitiesActions.init());
  }

  createEntity(entityDetails: NationalitiesEntity) {
    this.store.dispatch(NationalitiesActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: NationalitiesEntity) {
    this.store.dispatch(NationalitiesActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(NationalitiesActions.deleteEntity({entityId}));
  }
}
