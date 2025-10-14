import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store } from '@ngrx/store';

import * as MediaCheckActions from './media-check.actions';
import {  MediaCheckEntity } from './media-check.models';
import * as fromMediaCheck from './media-check.reducer';
import * as MediaCheckSelectors from './media-check.selectors';

@Injectable()
export class MediaCheckFacade {
  loaded$ = this.store.pipe(select(MediaCheckSelectors.getMediaCheckLoaded));
  allMediaCheck$ = this.store.pipe(select(MediaCheckSelectors.getAllMediaCheck));
  selectedMediaCheck$ = this.store.pipe(select(MediaCheckSelectors.getSelectedMediaCheck));
  loading$ = this.store.pipe(select(MediaCheckSelectors.getMediaCheckLoadingState));
  totalMediaCheck$ = this.store.pipe(select(MediaCheckSelectors.getTotalMediaCheck));
  btnState$ = this.store.pipe(select(MediaCheckSelectors.getBtnState));

  constructor(private store: Store<fromMediaCheck.MediaCheckPartialState>) {}

  getPaginatedMediaCheck(caseSystemId: string | number, state: ClrDatagridStateInterface) {
    this.store.dispatch(MediaCheckActions.getPaginatedMediaCheck({ caseSystemId, state }));
  }

  getAllMediaCheck(caseSystemId: string | number) {
    this.store.dispatch(MediaCheckActions.getAllMediaCheck({caseSystemId}));
  }


  getMediaCheckById(caseSystemId: string | number, articleId: string | number) {
    this.store.dispatch(MediaCheckActions.getMediaCheckById({caseSystemId, articleId}));
  }

}
