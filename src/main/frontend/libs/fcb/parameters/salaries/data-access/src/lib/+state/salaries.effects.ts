import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { SalariesService } from '../services/salaries.service';

import * as SalariesActions from './salaries.actions';

@Injectable()
export class SalariesEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(SalariesActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => SalariesActions.loadSalariesSuccess({ entityDetails })),
        catchError((error) =>
          of(SalariesActions.loadSalariesFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(SalariesActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => SalariesActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(SalariesActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(SalariesActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => SalariesActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(SalariesActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(SalariesActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => SalariesActions.deleteEntitySuccess()),
      catchError((error) => of(SalariesActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        SalariesActions.createEntitySuccess,
        SalariesActions.updateEntitySuccess,
        SalariesActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);


  constructor(
    private readonly actions$: Actions,
    private entityService: SalariesService
    ) {}
}
