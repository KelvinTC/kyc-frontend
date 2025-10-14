import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import * as AuthActions from './auth.actions';
import { exhaustMap, map, catchError, tap, share } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthenticationService } from '../services/authentication.service';
import { Router } from '@angular/router';


@Injectable()
export class AuthEffects {
  adminLogin$ = createEffect(() =>
  this.actions$.pipe(
    ofType(AuthActions.AdminLogin),
    exhaustMap((action) => {
      return this.authService
        .login(
          action.credentials,
          'YWRtaW4tcG9ydGFsOiNAVTdIanVjd3hPYUBCZUZZdlVjUnlhVnNNJU1uUUN2'
        )
        .pipe(
          map(() => {
            return AuthActions.LoginSuccess();
          }),
          catchError((error) => of(AuthActions.LoginFailure({ error })))
        );
    })
  )
);

sendOtp$ = createEffect(() =>
this.actions$.pipe(
  ofType(AuthActions.SendOtp),
  exhaustMap((action) => {
    return this.authService
      .sendOtp(
        action.otp
      )
      .pipe(
        map((userProfile) => {
          return AuthActions.SendOtpSuccess({userProfile});
        }),
        catchError((error) => of(AuthActions.SendOtpFailure({ error })))
      );
  })
)
);

getTenant$ = createEffect(() =>
this.actions$.pipe(
  ofType(AuthActions.GetTenant),
  exhaustMap((action) => {
    return this.authService
      .getTenant()
      .pipe(
        map((tenant) => {
          localStorage.setItem('clientId',tenant.clientId)
          localStorage.setItem('clientSecret', tenant.clientSecret)
          return AuthActions.GetTenantSuccess({ tenant });
        }),
        catchError((error) => of(AuthActions.GetTenantFailure({ error })))
      );
  })
)
);


logoutUser$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(AuthActions.Logout),
      tap(() => this.authService.logout())
    ),
  { dispatch: false }
);

loginSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(AuthActions.LoginSuccess),
      tap(() => {
        this.router.navigate(['auth/2-factor']);
      })
    ),
  { dispatch: false }
);

// sendOtpSuccess$ = createEffect(
//   () =>
//     this.actions$.pipe(
//       ofType(AuthActions.SendOtpSuccess),
//       tap(() => AuthActions.GetTenant())
//     ),
//   { dispatch: false }
// );

sendOTPtSuccess$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(AuthActions.SendOtpSuccess),
      tap((res) => {
        localStorage.setItem('username',res.userProfile.username);
        localStorage.setItem('accessToken', res.userProfile.accessToken);
        localStorage.setItem('branchId', res.userProfile.branchId);
        res.userProfile.roles.forEach(element => {
          if (element === 'BASIC_USER'){
            localStorage.setItem('isBasicUser', element);
          }
          if (element === 'ADMIN_USER'){
            localStorage.setItem('isAdminUser',element)
          }
        });
        this.router.navigate(['']);
      })
    ),
  { dispatch: false }
);


  constructor(
    private actions$: Actions,
    private authService: AuthenticationService,
    private router: Router
  ) {}
}
