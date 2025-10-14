import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { PropertyDensitiesService } from '../services/property-densities.service';

import * as PropertyDensitiesActions from './property-densities.actions';

@Injectable()
export class PropertyDensitiesEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PropertyDensitiesActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => PropertyDensitiesActions.loadPropertyDensitiesSuccess({ entityDetails })),
        catchError((error) =>
          of(PropertyDensitiesActions.loadPropertyDensitiesFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PropertyDensitiesActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => PropertyDensitiesActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(PropertyDensitiesActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(PropertyDensitiesActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => PropertyDensitiesActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(PropertyDensitiesActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(PropertyDensitiesActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => PropertyDensitiesActions.deleteEntitySuccess()),
      catchError((error) => of(PropertyDensitiesActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        PropertyDensitiesActions.createEntitySuccess,
        PropertyDensitiesActions.updateEntitySuccess,
        PropertyDensitiesActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);


  constructor(
    private readonly actions$: Actions,
    private entityService: PropertyDensitiesService
    ) {}
}
