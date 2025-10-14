import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { OccupationClassesService } from '../services/occupation-classes.service';

import * as OccupationClassesActions from './occupation-classes.actions';

@Injectable()
export class OccupationClassesEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(OccupationClassesActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => OccupationClassesActions.loadOccupationClassesSuccess({ entityDetails })),
        catchError((error) =>
          of(OccupationClassesActions.loadOccupationClassesFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(OccupationClassesActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => OccupationClassesActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(OccupationClassesActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(OccupationClassesActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => OccupationClassesActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(OccupationClassesActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(OccupationClassesActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => OccupationClassesActions.deleteEntitySuccess()),
      catchError((error) => of(OccupationClassesActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        OccupationClassesActions.createEntitySuccess,
        OccupationClassesActions.updateEntitySuccess,
        OccupationClassesActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);


  constructor(
    private readonly actions$: Actions,
    private entityService: OccupationClassesService
    ) {}
}
