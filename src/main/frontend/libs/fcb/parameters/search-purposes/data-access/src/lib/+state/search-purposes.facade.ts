import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as SearchPurposesActions from './search-purposes.actions';
import { SearchPurposesEntity } from './search-purposes.models';
import * as SearchPurposesFeature from './search-purposes.reducer';
import * as SearchPurposesSelectors from './search-purposes.selectors';

@Injectable()
export class SearchPurposesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(SearchPurposesSelectors.getSearchPurposesLoaded)
  );
  allSearchPurposes$ = this.store.pipe(
    select(SearchPurposesSelectors.getAllSearchPurposes)
  );
  selectedSearchPurposes$ = this.store.pipe(
    select(SearchPurposesSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(SearchPurposesSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(SearchPurposesSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(SearchPurposesSelectors.getBtnState)
  );

  constructor(private readonly store: Store<SearchPurposesFeature.SearchPurposesPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(SearchPurposesActions.init());
  }

  createEntity(entityDetails: SearchPurposesEntity) {
    this.store.dispatch(SearchPurposesActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: SearchPurposesEntity) {
    this.store.dispatch(SearchPurposesActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(SearchPurposesActions.deleteEntity({entityId}));
  }
}
