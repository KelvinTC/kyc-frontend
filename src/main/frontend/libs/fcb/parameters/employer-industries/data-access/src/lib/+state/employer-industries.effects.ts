import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { EmployerIndustriesService } from '../services/employer-industries.service';

import * as EmployerIndustriesActions from './employer-industries.actions';

@Injectable()
export class EmployerIndustriesEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(EmployerIndustriesActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => EmployerIndustriesActions.loadEmployerIndustriesSuccess({ entityDetails })),
        catchError((error) =>
          of(EmployerIndustriesActions.loadEmployerIndustriesFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(EmployerIndustriesActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => EmployerIndustriesActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(EmployerIndustriesActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(EmployerIndustriesActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => EmployerIndustriesActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(EmployerIndustriesActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(EmployerIndustriesActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => EmployerIndustriesActions.deleteEntitySuccess()),
      catchError((error) => of(EmployerIndustriesActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        EmployerIndustriesActions.createEntitySuccess,
        EmployerIndustriesActions.updateEntitySuccess,
        EmployerIndustriesActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);

  constructor(
    private readonly actions$: Actions,
    private entityService: EmployerIndustriesService
    ) {}
}
