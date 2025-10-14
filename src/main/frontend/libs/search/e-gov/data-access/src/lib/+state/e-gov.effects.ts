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
import { EGovService } from '../services/e-gov.service';
import { Utilities } from '@kyc/shared/utils';

import * as EGovActions from './e-gov.actions';
import * as fromEGov from './e-gov.reducer';
import * as EGovSelectors from './e-gov.selectors';

@Injectable()
export class EGovEffects {
  loadAllEGov$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EGovActions.getAllEGov),
      exhaustMap(() =>
        this.eGovService.getAllEGov().pipe(
          map((eGov) => EGovActions.getAllEGovSuccess({ eGov })),
          catchError((error) =>
            of(EGovActions.getAllEGovFailure({ error }))
          )
        )
      )
    )
  );


  loadEGovList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EGovActions.getPaginatedEGov),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(EGovSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.eGovService
          .getPaginatedEGov(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((eesObject) =>
              EGovActions.getPaginatedEGovSuccess({
                eGov: eesObject.content,
                total: eesObject.totalElements,
                page: eesObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(EGovActions.getPaginatedEGovFailure({ error }))
            )
          )
      )
    )
  );

  loadEGovBatchesList$ = createEffect(() =>
  this.actions$.pipe(
    ofType(EGovActions.getPaginatedEGovBatches),
    concatMap((action) =>
      of(action).pipe(
        withLatestFrom(
          this.store.pipe(select(EGovSelectors.getBatchesCurrentPageState))
        )
      )
    ),
    exhaustMap(([action, page]) =>
      this.eGovService
        .getPaginatedEGovBatches(
          Utilities.formatDatagridState(
            action.state,
            action.state?.page
              ? action.state.page.from! / action.state.page.size!
              : page
          )
        )
        .pipe(
          map((eesObject) =>
            EGovActions.getPaginatedEGovBatchesSuccess({
              eGov: eesObject.content,
              total: eesObject.totalElements,
              page: eesObject.pageable.pageNumber,
            })
          ),
          catchError((error) =>
            of(EGovActions.getPaginatedEGovBatchesFailure({ error }))
          )
        )
    )
  )
);


  createEGov$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EGovActions.createEGov),
      mergeMap((action) =>
        this.eGovService.createEGov(action.eGovDetails).pipe(
          map((eGovDetails) => EGovActions.createEGovuccess({eGovDetails})),
          catchError((error) => of(EGovActions.createEGovFailure({ error })))
        )
      )
    )
  );

  createEGovCollection$ = createEffect(() =>
  this.actions$.pipe(
    ofType(EGovActions.createEGovCollection),
    mergeMap((action) =>
      this.eGovService.validateEGovCollection(action.eGovDetails).pipe(
        map((eGovDetails) => EGovActions.createEGovCollectionSuccess({eGovDetails})),
        catchError((error) => of(EGovActions.createEGovCollectionFailure({ error })))
      )
    )
  )
);



  updateEGov$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EGovActions.updateEGov),
      mergeMap((action) =>
        this.eGovService.updateEGov(action.eGovId,action.eGovDetails).pipe(
          map((eGovDetails) => EGovActions.updateEGovuccess({eGovDetails})),
          catchError((error) => of(EGovActions.updateEGovFailure({ error })))
        )
      )
    )
  );

  getEGovById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EGovActions.getEGovById),
      mergeMap((action) =>
        this.eGovService.getEGovById(action.eGovId).pipe(
          map((eGovDetails) => EGovActions.getEGovByIdSuccess({eGovDetails})),
          catchError((error) => of(EGovActions.getEGovByIdFailure({ error })))
        )
      )
    )
  );

  createEGovByFile$ = createEffect(() =>
  this.actions$.pipe(
    ofType(EGovActions.createEGovByFile),
    mergeMap((action) =>
      this.eGovService
        .createEGovByFile(action.context)
        .pipe(
          map((eGovObject) =>
            EGovActions.createEGovByFileSuccess(
              eGovObject
            )
          ),
          catchError((error) =>
            of(
              EGovActions.createEGovByFileFailure({
                error,
              })
            )
          )
        )
    )
  )
  );
  


  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          EGovActions.createEGovuccess,
          EGovActions.updateEGovuccess,
          EGovActions.createEGovByFileSuccess,
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private eGovService: EGovService,
    private store: Store<fromEGov.EGovPartialState>
  ) {}
}
