import { Injectable } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { exhaustMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { SearchPurposesService } from '../services/search-purposes.service';

import * as SearchPurposesActions from './search-purposes.actions';

@Injectable()
export class SearchPurposesEffects {
  init$ = createEffect(() =>
  this.actions$.pipe(
    ofType(SearchPurposesActions.init),
    exhaustMap(() =>
      this.entityService.getAllEntities().pipe(
        map((entityDetails) => SearchPurposesActions.loadSearchPurposesSuccess({ entityDetails })),
        catchError((error) =>
          of(SearchPurposesActions.loadSearchPurposesFailure({ error }))
        )
      )
    )
  )
  );

  createEntity$ = createEffect(() =>
  this.actions$.pipe(
    ofType(SearchPurposesActions.createEntity),
    mergeMap((action) =>
      this.entityService.createEntity(action.entityDetails).pipe(
        map((entityDetails) => SearchPurposesActions.createEntitySuccess({entityDetails})),
        catchError((error) => of(SearchPurposesActions.createEntityFailure({ error })))
      )
    )
  )
);

updateEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(SearchPurposesActions.updateEntity),
  mergeMap((action) =>
    this.entityService.createEntity(action.entityDetails).pipe(
      map((entityDetails) => SearchPurposesActions.updateEntitySuccess({entityDetails})),
      catchError((error) => of(SearchPurposesActions.updateEntityFailure({ error })))
    )
  )
)
);

deleteEntity$ = createEffect(() =>
this.actions$.pipe(
  ofType(SearchPurposesActions.deleteEntity),
  mergeMap((action) =>
    this.entityService.deleteEntity(action.entityId).pipe(
      map(() => SearchPurposesActions.deleteEntitySuccess()),
      catchError((error) => of(SearchPurposesActions.deleteEntityFailure({ error })))
    )
  )
)
);

onSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        SearchPurposesActions.createEntitySuccess,
        SearchPurposesActions.updateEntitySuccess,
        SearchPurposesActions.deleteEntitySuccess,
      ),
      tap(() => Utilities.displayToast('success'))
    ),
  { dispatch: false }
);


  constructor(
    private readonly actions$: Actions,
    private entityService: SearchPurposesService
    ) {}
}
