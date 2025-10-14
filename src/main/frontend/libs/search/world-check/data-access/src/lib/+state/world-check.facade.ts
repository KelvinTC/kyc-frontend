import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store } from '@ngrx/store';

import * as WorldCheckActions from './world-check.actions';
import { WorldCheckCreateContext, WorldCheckEntity, WorldCheckResolveContext } from './world-check.models';
import * as fromWorldCheck from './world-check.reducer';
import * as WorldCheckSelectors from './world-check.selectors';

@Injectable()
export class WorldCheckFacade {
  loaded$ = this.store.pipe(select(WorldCheckSelectors.getWorldCheckLoaded));
  allWorldCheck$ = this.store.pipe(select(WorldCheckSelectors.getAllWorldCheck));
  selectedWorldCheck$ = this.store.pipe(select(WorldCheckSelectors.getSelectedWorldCheck));
  loading$ = this.store.pipe(select(WorldCheckSelectors.getWorldCheckLoadingState));
  totalWorldCheck$ = this.store.pipe(select(WorldCheckSelectors.getTotalWorldCheck));
  btnState$ = this.store.pipe(select(WorldCheckSelectors.getBtnState));

  constructor(private store: Store<fromWorldCheck.WorldCheckPartialState>) {}

  getPaginatedWorldCheck(state: ClrDatagridStateInterface) {
    this.store.dispatch(WorldCheckActions.getPaginatedWorldCheck({ state }));
  }

  getAllWorldCheck() {
    this.store.dispatch(WorldCheckActions.getAllWorldCheck());
  }

  createWorldCheck(worldCheckDetails: WorldCheckCreateContext) {
    this.store.dispatch(WorldCheckActions.createWorldCheck({worldCheckDetails}));
  }

  createWorldCheckCorporate(worldCheckDetails: WorldCheckCreateContext) {
    this.store.dispatch(WorldCheckActions.createWorldCheckCorporate({worldCheckDetails}));
  }

  updateWorldCheck(worldCheckDetails: WorldCheckResolveContext) {
    this.store.dispatch(WorldCheckActions.updateWorldCheck({worldCheckDetails}));
  }

  getWorldCheckById(worldCheckId: string | number) {
    this.store.dispatch(WorldCheckActions.getWorldCheckById({worldCheckId}));
  }

  activateOngoingScreening(caseSystemId: string | number) {
    this.store.dispatch(WorldCheckActions.activateOngoingScreening({caseSystemId}));
  }

  disableOngoingScreening(caseSystemId: string | number) {
    this.store.dispatch(WorldCheckActions.disableOngoingScreening({caseSystemId}));
  }

  getPaginatedWorldCheckOngoing(state: ClrDatagridStateInterface) {
    this.store.dispatch(WorldCheckActions.getPaginatedWorldCheckOngoing({ state }));
  }

  getAllWorldCheckOngoing() {
    this.store.dispatch(WorldCheckActions.getAllWorldCheckOngoing());
  }

}
