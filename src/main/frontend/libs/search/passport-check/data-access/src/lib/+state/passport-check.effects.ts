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
import { PassportCheckService } from '../services/passport-check.service';
import { Utilities } from '@kyc/shared/utils';

import * as PassportCheckActions from './passport-check.actions';
import * as fromPassportCheck from './passport-check.reducer';
import * as PassportCheckSelectors from './passport-check.selectors';

@Injectable()
export class PassportCheckEffects {
  loadPassportCheckList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PassportCheckActions.getPaginatedPassportCheck),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(PassportCheckSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.passportCheckService
          .getPaginatedPassportCheck(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((passportesObject) =>
              PassportCheckActions.getPaginatedPassportCheckSuccess({
                passportCheck: passportesObject.content,
                total: passportesObject.totalElements,
                page: passportesObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(PassportCheckActions.getPaginatedPassportCheckFailure({ error }))
            )
          )
      )
    )
  );

  loadAllPassportCheck$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PassportCheckActions.getAllPassportCheck),
    exhaustMap(() =>
      this.passportCheckService.getAllPassportCheck().pipe(
        map((passportCheck) => PassportCheckActions.getAllPassportCheckSuccess({ passportCheck })),
        catchError((error) =>
          of(PassportCheckActions.getAllPassportCheckFailure({ error }))
        )
      )
    )
  )
);



  createPassportCheck$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PassportCheckActions.createPassportCheck),
      mergeMap((action) =>
        this.passportCheckService.createPassportCheck(action.passportCheckDetails).pipe(
          map((passportCheckDetails) => PassportCheckActions.createPassportCheckuccess({passportCheckDetails})),
          catchError((error) => of(PassportCheckActions.createPassportCheckFailure({ error })))
        )
      )
    )
  );

  validatePassport$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PassportCheckActions.validatePassport),
    mergeMap((action) =>
      this.passportCheckService.validatePassport(action.passportCheckId,action.valid).pipe(
        map((passportCheckDetails) => PassportCheckActions.validatePassportSuccess({passportCheckDetails})),
        catchError((error) => of(PassportCheckActions.validatePassportFailure({ error })))
      )
    )
  )
);



  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          PassportCheckActions.createPassportCheckuccess,
          PassportCheckActions.validatePassportSuccess,
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private passportCheckService: PassportCheckService,
    private store: Store<fromPassportCheck.PassportCheckPartialState>
  ) {}
}
