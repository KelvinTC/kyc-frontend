/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import {
  mergeMap,
  map,
  catchError,
  exhaustMap,
  concatMap,
  withLatestFrom,
  tap,
} from 'rxjs/operators';
import { of } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { WorldCheckService } from '../services/world-check.service';
import { Utilities } from '@kyc/shared/utils';

import * as WorldCheckActions from './world-check.actions';
import * as fromWorldCheck from './world-check.reducer';
import * as WorldCheckSelectors from './world-check.selectors';

@Injectable()
export class WorldCheckEffects {
  loadAllWorldCheck$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorldCheckActions.getAllWorldCheck),
      exhaustMap(() =>
        this.worldCheckService.getAllWorldCheck().pipe(
          map((worldCheck) => WorldCheckActions.getAllWorldCheckSuccess({ worldCheck })),
          catchError((error) =>
            of(WorldCheckActions.getAllWorldCheckFailure({ error }))
          )
        )
      )
    )
  );

  loadAllWorldCheckOngoing$ = createEffect(() =>
  this.actions$.pipe(
    ofType(WorldCheckActions.getAllWorldCheckOngoing),
    exhaustMap(() =>
      this.worldCheckService.getAllWorldCheckOngoing().pipe(
        map((worldCheck) => WorldCheckActions.getAllWorldCheckOngoingSuccess({ worldCheck })),
        catchError((error) =>
          of(WorldCheckActions.getAllWorldCheckOngoingFailure({ error }))
        )
      )
    )
  )
);

  loadWorldCheckList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorldCheckActions.getPaginatedWorldCheck),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(WorldCheckSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.worldCheckService
          .getPaginatedWorldCheck(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((worldesObject) =>
              WorldCheckActions.getPaginatedWorldCheckSuccess({
                worldCheck: worldesObject.content,
                total: worldesObject.totalElements,
                page: worldesObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(WorldCheckActions.getPaginatedWorldCheckFailure({ error }))
            )
          )
      )
    )
  );

  loadWorldCheckOngoingList$ = createEffect(() =>
  this.actions$.pipe(
    ofType(WorldCheckActions.getPaginatedWorldCheckOngoing),
    concatMap((action) =>
      of(action).pipe(
        withLatestFrom(
          this.store.pipe(select(WorldCheckSelectors.getCurrentPageState))
        )
      )
    ),
    exhaustMap(([action, page]) =>
      this.worldCheckService
        .getPaginatedWorldCheckOngoing(
          Utilities.formatDatagridState(
            action.state,
            action.state?.page
              ? action.state.page.from! / action.state.page.size!
              : page
          )
        )
        .pipe(
          map((worldesObject) =>
            WorldCheckActions.getPaginatedWorldCheckOngoingSuccess({
              worldCheck: worldesObject.content,
              total: worldesObject.totalElements,
              page: worldesObject.pageable.pageNumber,
            })
          ),
          catchError((error) =>
            of(WorldCheckActions.getPaginatedWorldCheckOngoingFailure({ error }))
          )
        )
    )
  )
);



  createWorldCheck$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorldCheckActions.createWorldCheck),
      mergeMap((action) =>
        this.worldCheckService.createWorldCheck(action.worldCheckDetails).pipe(
          map((worldCheckDetails) => WorldCheckActions.createWorldCheckuccess({worldCheckDetails})),
          catchError((error) => of(WorldCheckActions.createWorldCheckFailure({ error })))
        )
      )
    )
  );

  createWorldCheckCorporate$ = createEffect(() =>
  this.actions$.pipe(
    ofType(WorldCheckActions.createWorldCheckCorporate),
    mergeMap((action) =>
      this.worldCheckService.createWorldCheckCorporate(action.worldCheckDetails).pipe(
        map((worldCheckDetails) => WorldCheckActions.createWorldCheckCorporateSuccess({worldCheckDetails})),
        catchError((error) => of(WorldCheckActions.createWorldCheckCorporateFailure({ error })))
      )
    )
  )
);



  updateWorldCheck$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorldCheckActions.updateWorldCheck),
      mergeMap((action) =>
        this.worldCheckService.updateWorldCheck(action.worldCheckDetails).pipe(
          map((worldCheckDetails) => WorldCheckActions.updateWorldCheckuccess({worldCheckDetails})),
          catchError((error) => of(WorldCheckActions.updateWorldCheckFailure({ error })))
        )
      )
    )
  );

  getWorldCheckById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorldCheckActions.getWorldCheckById),
      mergeMap((action) =>
        this.worldCheckService.getWorldCheckById(action.worldCheckId).pipe(
          map((worldCheckDetails) => WorldCheckActions.getWorldCheckByIdSuccess({worldCheckDetails})),
          catchError((error) => of(WorldCheckActions.getWorldCheckByIdFailure({ error })))
        )
      )
    )
  );

  activateOngoingScreening$ = createEffect(() =>
  this.actions$.pipe(
    ofType(WorldCheckActions.activateOngoingScreening),
    mergeMap((action) =>
      this.worldCheckService.activateOngoingScreening(action.caseSystemId).pipe(
        map((worldCheckDetails) => WorldCheckActions.activateOngoingScreeningSuccess({worldCheckDetails})),
        catchError((error) => of(WorldCheckActions.activateOngoingScreeningFailure({ error })))
      )
    )
  )
);

disableOngoingScreening$ = createEffect(() =>
this.actions$.pipe(
  ofType(WorldCheckActions.disableOngoingScreening),
  mergeMap((action) =>
    this.worldCheckService.disableOngoingScreening(action.caseSystemId).pipe(
      map(() => WorldCheckActions.disableOngoingScreeningSuccess()),
      catchError((error) => of(WorldCheckActions.disableOngoingScreeningFailure({ error })))
    )
  )
)
);


  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          WorldCheckActions.createWorldCheckuccess,
          WorldCheckActions.createWorldCheckCorporateSuccess,
          WorldCheckActions.updateWorldCheckuccess,
          WorldCheckActions.activateOngoingScreeningSuccess,
          WorldCheckActions.disableOngoingScreeningSuccess,
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private worldCheckService: WorldCheckService,
    private store: Store<fromWorldCheck.WorldCheckPartialState>
  ) {}
}
