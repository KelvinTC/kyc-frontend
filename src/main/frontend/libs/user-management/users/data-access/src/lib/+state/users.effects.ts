/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as fromUsers from './users.reducer';
import * as UsersActions from './users.actions';
import * as UsersSelectors from './users.selectors';
import {
  mergeMap,
  map,
  catchError,
  concatMap,
  withLatestFrom,
  share,
  exhaustMap,
  tap,
} from 'rxjs/operators';
import { of } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { UsersService } from '../services/users.service';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class UsersEffects {
  createUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.createUser),
      mergeMap((action) =>
        this.usersService.createUser(action.userDetails).pipe(
          map((user) => UsersActions.createUserSuccess(user)),
          catchError((error) => of(UsersActions.createUserFailure({ error })))
        )
      )
    )
  );

  updateUser$ = createEffect(() =>
  this.actions$.pipe(
    ofType(UsersActions.updateUser),
    mergeMap((action) =>
      this.usersService.updateUser(action.userDetails, action.userId).pipe(
        map((user) => UsersActions.updateUserSuccess(user)),
        catchError((error) => of(UsersActions.updateUserFailure({ error })))
      )
    )
  )
);

  getMyAccount$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.createUser),
      mergeMap(() =>
        this.usersService.getMyAccount().pipe(
          map((user) => UsersActions.getMyAccountSuccess(user)),
          catchError((error) => of(UsersActions.getMyAccountFailure({ error })))
        )
      )
    )
  );

  deRegisterUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.deRegisterUser),
      mergeMap((action) =>
        this.usersService.deRegisterUser(action.userId.toString()).pipe(
          map(() => UsersActions.deRegisterUserSuccess()),
          catchError((error) =>
            of(UsersActions.deRegisterUserFailure({ error }))
          )
        )
      ),
      share()
    )
  );

  loadUserList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.getPaginatedUsers),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(UsersSelectors.getCurrentPageState))
          )
        )
      ),
      mergeMap(([action, page]) =>
        this.usersService
          .getPaginatedUsers(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? Math.round(action.state.page.from! / action.state.page.size!)
                : page
            )
          )
          .pipe(
            map((userObject) =>
              UsersActions.getPaginatedUsersSuccess({
                users: userObject.content,
                total: userObject.totalElements,
                page: userObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(UsersActions.getPaginatedUsersFailure({ error }))
            )
          )
      )
    )
  );

  loadAllUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.getAllUsers),
      exhaustMap(() =>
        this.usersService.getAllUsers().pipe(
          map((users) => UsersActions.getAllUsersSuccess({ users })),
          catchError((error) => of(UsersActions.getAllUsersFailure({ error })))
        )
      )
    )
  );

  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          UsersActions.createUserSuccess,
          UsersActions.deRegisterUserSuccess
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private usersService: UsersService,
    private store: Store<fromUsers.UsersPartialState>
  ) {}
}
