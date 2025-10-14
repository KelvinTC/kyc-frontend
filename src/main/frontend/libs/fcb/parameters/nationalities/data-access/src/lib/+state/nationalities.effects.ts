import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { NationalitiesService } from '../services/nationalities.service';

import * as NationalitiesActions from './nationalities.actions';

@Injectable()
export class NationalitiesEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(NationalitiesActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => NationalitiesActions.loadNationalitiesSuccess({ entityDetails })),
        catchError((error) =>
          of(NationalitiesActions.loadNationalitiesFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(NationalitiesActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => NationalitiesActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(NationalitiesActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(NationalitiesActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => NationalitiesActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(NationalitiesActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(NationalitiesActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => NationalitiesActions.deleteEntitySuccess()),
      catchError((error) => of(NationalitiesActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        NationalitiesActions.createEntitySuccess,
        NationalitiesActions.updateEntitySuccess,
        NationalitiesActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);


  constructor(
    private readonly actions$: Actions,
    private entityService: NationalitiesService
    ) {}
}
