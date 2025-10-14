/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as fromUserPermissions from './user-permissions.reducer';
import * as UserPermissionsActions from './user-permissions.actions';
import * as UserPermissionsSelectors from './user-permissions.selectors';
import { UserPermissionsService } from '../services/user-permissions.service';
import { Store, select } from '@ngrx/store';
import {
  concatMap,
  withLatestFrom,
  mergeMap,
  map,
  catchError,
  tap,
} from 'rxjs/operators';
import { of } from 'rxjs';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class UserPermissionsEffects {
  loadUserPermissions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserPermissionsActions.loadPaginatedUserPermissions),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(
              select(UserPermissionsSelectors.getCurrentPageState)
            )
          )
        )
      ),
      mergeMap(([action, page]) =>
        this.userPermissionsService
          .getPaginatedUserPermissions(
            action.userId,
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? Math.round(action.state.page.from! / action.state.page.size!)
                : page
            )
          )
          .pipe(
            map((userPermissionObject) =>
              UserPermissionsActions.loadPaginatedUserPermissionsSuccess(
                userPermissionObject.content,
                userPermissionObject.totalElements,
                userPermissionObject.pageable.pageNumber
              )
            ),
            catchError((error) =>
              of(
                UserPermissionsActions.loadPaginatedUserPermissionsFailure({
                  error,
                })
              )
            )
          )
      )
    )
  );

  loadAllUserPermissions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserPermissionsActions.loadAllUserPermissions),

      mergeMap((action) =>
        this.userPermissionsService.getAllUserPermissions(action.userId).pipe(
          map((userPermissions) =>
            UserPermissionsActions.loadAllUserPermissionsSuccess(
              userPermissions
            )
          ),
          catchError((error) =>
            of(
              UserPermissionsActions.loadAllUserPermissionsFailure({
                error,
              })
            )
          )
        )
      )
    )
  );

  createUserPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserPermissionsActions.createUserPermissions),
      mergeMap((action) =>
        this.userPermissionsService
          .createUserPermissions(action.userId, action.permissionIds)
          .pipe(
            map((userPermission) =>
              UserPermissionsActions.createUserPermissionsSuccess(
                userPermission
              )
            ),
            catchError((error) =>
              of(UserPermissionsActions.createUserPermissionsFailure({ error }))
            )
          )
      )
    )
  );

  deleteUserPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserPermissionsActions.deleteUserPermissions),
      mergeMap((action) =>
        this.userPermissionsService
          .deleteUserPermissions(action.userPermissionIds)
          .pipe(
            map(() =>
              UserPermissionsActions.deleteUserPermissionsSuccess(
                action.userPermissionIds
              )
            ),
            catchError((error) =>
              of(UserPermissionsActions.deleteUserPermissionsFailure({ error }))
            )
          )
      )
    )
  );

  loadAdminUnassignedUserPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserPermissionsActions.loadAdminUnassignedUserPermissions),
      mergeMap((action) =>
        this.userPermissionsService
          .getAdminUnassignedUserPermissions(action.userId)
          .pipe(
            map((userPermissions) =>
              UserPermissionsActions.loadAdminUnassignedUserPermissionsSuccess(
                userPermissions
              )
            ),
            catchError((error) =>
              of(
                UserPermissionsActions.loadAdminUnassignedUserPermissionsFailure(
                  { error }
                )
              )
            )
          )
      )
    )
  );

  loadClientUnassignedUserPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserPermissionsActions.loadClientUnassignedUserPermissions),
      mergeMap((action) =>
        this.userPermissionsService
          .getClientUnassignedUserPermissions(action.userId)
          .pipe(
            map((userPermissions) =>
              UserPermissionsActions.loadClientUnassignedUserPermissionsSuccess(
                userPermissions
              )
            ),
            catchError((error) =>
              of(
                UserPermissionsActions.loadClientUnassignedUserPermissionsFailure(
                  { error }
                )
              )
            )
          )
      )
    )
  );


  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          UserPermissionsActions.createUserPermissionsSuccess,
          UserPermissionsActions.deleteUserPermissionsSuccess
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private userPermissionsService: UserPermissionsService,
    private store: Store<fromUserPermissions.UserPermissionsPartialState>
  ) {}
}
