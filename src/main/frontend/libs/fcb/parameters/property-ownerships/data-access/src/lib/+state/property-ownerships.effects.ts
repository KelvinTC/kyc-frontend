import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { PropertyOwnershipsService } from '../services/property-ownerships.service';

import * as PropertyOwnershipsActions from './property-ownerships.actions';

@Injectable()
export class PropertyOwnershipsEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PropertyOwnershipsActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => PropertyOwnershipsActions.loadPropertyOwnershipsSuccess({ entityDetails })),
        catchError((error) =>
          of(PropertyOwnershipsActions.loadPropertyOwnershipsFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PropertyOwnershipsActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => PropertyOwnershipsActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(PropertyOwnershipsActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(PropertyOwnershipsActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => PropertyOwnershipsActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(PropertyOwnershipsActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(PropertyOwnershipsActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => PropertyOwnershipsActions.deleteEntitySuccess()),
      catchError((error) => of(PropertyOwnershipsActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        PropertyOwnershipsActions.createEntitySuccess,
        PropertyOwnershipsActions.updateEntitySuccess,
        PropertyOwnershipsActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);


  constructor(
    private readonly actions$: Actions,
    private entityService: PropertyOwnershipsService
    ) {}
}
