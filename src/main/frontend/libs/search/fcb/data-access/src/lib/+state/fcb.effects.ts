/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as fromFcb from './fcb.reducer';
import * as FcbActions from './fcb.actions';
import * as FcbSelectors from './fcb.selectors';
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
import { FcbService } from '../services/fcb.service';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class FcbEffects {
  loadAllFcb$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FcbActions.getAllFcb),
      exhaustMap(() =>
        this.fcbService.getAllFcb().pipe(
          map((fcb) => FcbActions.getAllFcbSuccess({ fcb })),
          catchError((error) =>
            of(FcbActions.getAllFcbFailure({ error }))
          )
        )
      )
    )
  );

  loadFcbList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FcbActions.getPaginatedFcb),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(FcbSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.fcbService
          .getPaginatedFcb(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((fcbObject) =>
              FcbActions.getPaginatedFcbSuccess({
                fcb: fcbObject.content,
                total: fcbObject.totalElements,
                page: fcbObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(FcbActions.getPaginatedFcbFailure({ error }))
            )
          )
      )
    )
  );



  createFcb$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FcbActions.createFcb),
      mergeMap((action) =>
        this.fcbService.createFcb(action.fcbDetails).pipe(
          map((fcbDetails) => FcbActions.createFcbSuccess({fcbDetails})),
          catchError((error) => of(FcbActions.createFcbFailure({ error })))
        )
      )
    )
  );



  updateFcb$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FcbActions.updateFcb),
      mergeMap((action) =>
        this.fcbService.updateFcb(action.fcbId,action.fcbDetails).pipe(
          map((fcbDetails) => FcbActions.updateFcbSuccess({fcbDetails})),
          catchError((error) => of(FcbActions.updateFcbFailure({ error })))
        )
      )
    )
  );

  getFcbById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FcbActions.getFcbById),
      mergeMap((action) =>
        this.fcbService.getFcbById(action.fcbId).pipe(
          map((fcbDetails) => FcbActions.getFcbByIdSuccess({fcbDetails})),
          catchError((error) => of(FcbActions.getFcbByIdFailure({ error })))
        )
      )
    )
  );


  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          FcbActions.createFcbSuccess,
          FcbActions.updateFcbSuccess,
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private fcbService: FcbService,
    private store: Store<fromFcb.FcbPartialState>
  ) {}
}
