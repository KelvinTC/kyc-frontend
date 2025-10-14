import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store } from '@ngrx/store';

import * as WorldCheckRelationshipsActions from './world-check-relationships.actions';
import { WorldCheckRelationshipsEntity,  } from './world-check-relationships.models';
import * as fromWorldCheckRelationships from './world-check-relationships.reducer';
import * as WorldCheckRelationshipsSelectors from './world-check-relationships.selectors';

@Injectable()
export class WorldCheckRelationshipsFacade {
  loaded$ = this.store.pipe(select(WorldCheckRelationshipsSelectors.getWorldCheckRelationshipsLoaded));
  allWorldCheckRelationships$ = this.store.pipe(select(WorldCheckRelationshipsSelectors.getAllWorldCheckRelationships));
  selectedWorldCheckRelationship$ = this.store.pipe(select(WorldCheckRelationshipsSelectors.getSelectedWorldCheckRelationship));
  loading$ = this.store.pipe(select(WorldCheckRelationshipsSelectors.getWorldCheckRelationshipsLoadingState));
  totalWorldCheckRelationships$ = this.store.pipe(select(WorldCheckRelationshipsSelectors.getTotalWorldCheckRelationships));
  btnState$ = this.store.pipe(select(WorldCheckRelationshipsSelectors.getBtnState));

  constructor(private store: Store<fromWorldCheckRelationships.WorldCheckRelationshipsPartialState>) {}

  getPaginatedWorldCheckCaseRelationships(referenceId: string | number, state: ClrDatagridStateInterface) {
    this.store.dispatch(WorldCheckRelationshipsActions.getPaginatedWorldCheckCaseRelationships({ referenceId, state }));
  }

  getAllWorldCheckCaseRelationships(referenceId: string | number) {
    this.store.dispatch(WorldCheckRelationshipsActions.getAllWorldCheckCaseRelationships({ referenceId }));
  }

  getWorldCheckProfile(referenceId: string | number) {
    this.store.dispatch(WorldCheckRelationshipsActions.getWorldCheckProfile({ referenceId }));
  }

}
