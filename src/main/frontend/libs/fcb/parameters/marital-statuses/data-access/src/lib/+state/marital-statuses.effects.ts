import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { fetch } from '@nrwl/angular';

import * as MaritalStatusesActions from './marital-statuses.actions';
import * as MaritalStatusesFeature from './marital-statuses.reducer';

@Injectable()
export class MaritalStatusesEffects {
  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MaritalStatusesActions.init),
      fetch({
        run: (action) => {
          // Your custom service 'load' logic goes here. For now just return a success action...
          return MaritalStatusesActions.loadMaritalStatusesSuccess({
            maritalStatuses: [],
          });
        },
        onError: (action, error) => {
          console.error('Error', error);
          return MaritalStatusesActions.loadMaritalStatusesFailure({ error });
        },
      })
    )
  );

  constructor(private readonly actions$: Actions) {}
}
