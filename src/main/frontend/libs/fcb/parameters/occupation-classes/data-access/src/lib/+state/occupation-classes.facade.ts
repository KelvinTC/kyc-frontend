import { Injectable } from '@angular/core';
import { select, Store, Action } from '@ngrx/store';

import * as OccupationClassesActions from './occupation-classes.actions';
import { OccupationClassesEntity } from './occupation-classes.models';
import * as OccupationClassesFeature from './occupation-classes.reducer';
import * as OccupationClassesSelectors from './occupation-classes.selectors';

@Injectable()
export class OccupationClassesFacade {
  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(OccupationClassesSelectors.getOccupationClassesLoaded)
  );
  allOccupationClasses$ = this.store.pipe(
    select(OccupationClassesSelectors.getAllOccupationClasses)
  );
  selectedOccupationClasses$ = this.store.pipe(
    select(OccupationClassesSelectors.getSelectedEntity)
  );
  loading$ = this.store.pipe(
    select(OccupationClassesSelectors.getEntitiesLoadingState)
  );
  totalEntities$ = this.store.pipe(
    select(OccupationClassesSelectors.getTotalEntities)
  );
  btnState$ = this.store.pipe(
    select(OccupationClassesSelectors.getBtnState)
  );

  constructor(private readonly store: Store<OccupationClassesFeature.OccupationClassesPartialState>) {}

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(OccupationClassesActions.init());
  }

  createEntity(entityDetails: OccupationClassesEntity) {
    this.store.dispatch(OccupationClassesActions.createEntity({entityDetails}));
  }

  updateEntity(entityDetails: OccupationClassesEntity) {
    this.store.dispatch(OccupationClassesActions.updateEntity({entityDetails}));
  }

  deleteEntity(entityId: string | number) {
    this.store.dispatch(OccupationClassesActions.deleteEntity({entityId}));
  }
}
