import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as PasswordPolicyActions from './password-policy.actions';
import { map, catchError, mergeMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { PasswordPolicyService } from '../services/password-policy.service';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class PasswordPolicyEffects {
  loadPasswordPolicy$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PasswordPolicyActions.loadPasswordPolicy),
      mergeMap(() =>
        this.passwordPolicyService.getPasswordPolicy().pipe(
          map((passwordPolicy) =>
            PasswordPolicyActions.loadPasswordPolicySuccess({
              passwordPolicy,
            })
          ),
          catchError((error) =>
            of(PasswordPolicyActions.loadPasswordPolicyFailure({ error }))
          )
        )
      )
    )
  );

  updatePasswordPolicy$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PasswordPolicyActions.updatePasswordPolicy),
      mergeMap((action) =>
        this.passwordPolicyService
          .updatePasswordPolicy(action.passwordPolicyDetails)
          .pipe(
            map((passwordPolicy) =>
              PasswordPolicyActions.updatePasswordPolicySuccess(passwordPolicy)
            ),
            catchError((error) =>
              of(PasswordPolicyActions.updatePasswordPolicyFailure({ error }))
            )
          )
      )
    )
  );

  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PasswordPolicyActions.updatePasswordPolicySuccess),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private passwordPolicyService: PasswordPolicyService
  ) {}
}
