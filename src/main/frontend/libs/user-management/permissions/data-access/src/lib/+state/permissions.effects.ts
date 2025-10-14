/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as fromPermissions from './permissions.reducer';
import * as PermissionsActions from './permissions.actions';
import * as PermissionsSelectors from './permissions.selectors';
import {
  mergeMap,
  map,
  catchError,
  exhaustMap,
  concatMap,
  withLatestFrom,
  tap,
  switchMap,
} from 'rxjs/operators';
import { of } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { PermissionsService } from '../services/permissions.service';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class PermissionsEffects {
  loadAllPermissions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PermissionsActions.getAllPermissions),
      exhaustMap(() =>
        this.permissionsService.getAllPermissions().pipe(
          map((permissions) =>
            PermissionsActions.getAllPermissionsSuccess({ permissions })
          ),
          catchError((error) =>
            of(PermissionsActions.getAllPermissionsFailure({ error }))
          )
        )
      )
    )
  );

  loadAllClientAccesiblePermissions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PermissionsActions.getAllClientAccessiblePermissions),
      exhaustMap(() =>
        this.permissionsService.getAllClientAccessiblePermissions().pipe(
          map((permissions) =>
            PermissionsActions.getAllClientAccessiblePermissionsSuccess({
              permissions,
            })
          ),
          catchError((error) =>
            of(
              PermissionsActions.getAllClientAccessiblePermissionsFailure({
                error,
              })
            )
          )
        )
      )
    )
  );

  loadPermissionList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PermissionsActions.getPaginatedPermissions),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(PermissionsSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.permissionsService
          .getPaginatedPermissions(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((permissionsObject) =>
              PermissionsActions.getPaginatedPermissionsSuccess({
                permissions: permissionsObject.content,
                total: permissionsObject.totalElements,
                page: permissionsObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(PermissionsActions.getPaginatedPermissionsFailure({ error }))
            )
          )
      )
    )
  );

  updatePermission$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PermissionsActions.updatePermission),
      mergeMap((action) =>
        this.permissionsService.updatePermission(action.permissionId.toString(),action.permissionDetails).pipe(
          map((permission) =>
            PermissionsActions.updatePermissionSuccess(permission)
          ),
          catchError((error) =>
            of(PermissionsActions.updatePermissionFailure({ error }))
          )
        )
      )
    )
  );

  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PermissionsActions.updatePermissionSuccess),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private permissionsService: PermissionsService,
    private store: Store<fromPermissions.PermissionsPartialState>
  ) {}
}
