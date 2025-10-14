import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { LoanPurposesService } from '../services/loan-purposes.service';

import * as LoanPurposesActions from './loan-purposes.actions';

@Injectable()
export class LoanPurposesEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(LoanPurposesActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => LoanPurposesActions.loadLoanPurposesSuccess({ entityDetails })),
        catchError((error) =>
          of(LoanPurposesActions.loadLoanPurposesFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(LoanPurposesActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => LoanPurposesActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(LoanPurposesActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(LoanPurposesActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => LoanPurposesActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(LoanPurposesActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(LoanPurposesActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => LoanPurposesActions.deleteEntitySuccess()),
      catchError((error) => of(LoanPurposesActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        LoanPurposesActions.createEntitySuccess,
        LoanPurposesActions.updateEntitySuccess,
        LoanPurposesActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);


  constructor(
    private readonly actions$: Actions,
    private entityService: LoanPurposesService
    ) {}
}
