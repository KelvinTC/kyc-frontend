/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { select, Store } from '@ngrx/store';
import { fetch } from '@nrwl/angular';
import { of } from 'rxjs';
import { concatMap, withLatestFrom, exhaustMap, map, catchError, mergeMap } from 'rxjs/operators';
import { WorldCheckRelationshipsService } from '../services/world-check-relationships.service';

import * as WorldCheckRelationshipsActions from './world-check-relationships.actions';
import * as fromWorldCheckRelationships from './world-check-relationships.reducer';
import * as WorldCheckRelationshipsSelectors from './world-check-relationships.selectors';

@Injectable()
export class WorldCheckRelationshipsEffects {
  loadWorldCheckRelationshipsList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorldCheckRelationshipsActions.getPaginatedWorldCheckCaseRelationships),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(WorldCheckRelationshipsSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.worldCheckRelationshipsService
          .getPaginatedWorldCheckCaseRelationships(
            action.referenceId,
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((worldesObject) =>
              WorldCheckRelationshipsActions.getPaginatedWorldCheckCaseRelationshipsSuccess({
                worldCheckCaseRelationships: worldesObject.content,
                total: worldesObject.totalElements,
                page: worldesObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(WorldCheckRelationshipsActions.getPaginatedWorldCheckCaseRelationshipsFailure({ error }))
            )
          )
      )
    )
  );

  loadAllWorldCheckRelationships$ = createEffect(() =>
  this.actions$.pipe(
    ofType(WorldCheckRelationshipsActions.getAllWorldCheckCaseRelationships),
    exhaustMap((action) =>
      this.worldCheckRelationshipsService.getAllWorldCheckCaseRelationships(action.referenceId).pipe(
        map((worldCheckCaseRelationships) => WorldCheckRelationshipsActions.getAllWorldCheckCaseRelationshipsSuccess({ worldCheckCaseRelationships })),
        catchError((error) =>
          of(WorldCheckRelationshipsActions.getAllWorldCheckCaseRelationshipsFailure({ error }))
        )
      )
    )
  )
);

getWorldCheckProfile$ = createEffect(() =>
this.actions$.pipe(
  ofType(WorldCheckRelationshipsActions.getWorldCheckProfile),
  mergeMap((action) =>
    this.worldCheckRelationshipsService.getWorldCheckProfile(action.referenceId).pipe(
      map((worldCheckProfileDetails) => WorldCheckRelationshipsActions.getWorldCheckProfileSuccess({worldCheckProfileDetails})),
      catchError((error) => of(WorldCheckRelationshipsActions.getWorldCheckProfileFailure({ error })))
    )
  )
)
);


  constructor(
    private actions$: Actions,
    private worldCheckRelationshipsService: WorldCheckRelationshipsService,
    private store: Store<fromWorldCheckRelationships.WorldCheckRelationshipsPartialState>
  ) {}
}
