/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as fromGroupPermissions from './group-permissions.reducer';
import * as GroupPermissionsActions from './group-permissions.actions';
import * as GroupPermissionsSelectors from './group-permissions.selectors';
import { GroupPermissionsService } from '../services/group-permissions.service';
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
export class GroupPermissionsEffects {
  loadGroupPermissions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupPermissionsActions.loadPaginatedGroupPermissions),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(
              select(GroupPermissionsSelectors.getCurrentPageState)
            )
          )
        )
      ),
      mergeMap(([action, page]) =>
        this.groupPermissionsService
          .getPaginatedGroupPermissions(
            action.groupId,
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? Math.round(action.state.page.from! / action.state.page.size!)
                : page
            )
          )
          .pipe(
            map((groupPermissionObject) =>
              GroupPermissionsActions.loadPaginatedGroupPermissionsSuccess(
                groupPermissionObject.content,
                groupPermissionObject.totalElements,
                groupPermissionObject.pageable.pageNumber
              )
            ),
            catchError((error) =>
              of(
                GroupPermissionsActions.loadPaginatedGroupPermissionsFailure({
                  error,
                })
              )
            )
          )
      )
    )
  );

  loadAllGroupPermissions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupPermissionsActions.loadAllGroupPermissions),

      mergeMap((action) =>
        this.groupPermissionsService
          .getAllGroupPermissions(action.groupId)
          .pipe(
            map((groupPermissions) =>
              GroupPermissionsActions.loadAllGroupPermissionsSuccess(
                groupPermissions
              )
            ),
            catchError((error) =>
              of(
                GroupPermissionsActions.loadAllGroupPermissionsFailure({
                  error,
                })
              )
            )
          )
      )
    )
  );

  createGroupPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupPermissionsActions.createGroupPermissions),
      mergeMap((action) =>
        this.groupPermissionsService
          .createGroupPermissions(action.groupId, action.permissionIds)
          .pipe(
            map((groupPermission) =>
              GroupPermissionsActions.createGroupPermissionsSuccess(
                groupPermission
              )
            ),
            catchError((error) =>
              of(
                GroupPermissionsActions.createGroupPermissionsFailure({ error })
              )
            )
          )
      )
    )
  );

  deleteGroupPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupPermissionsActions.deleteGroupPermissions),
      mergeMap((action) =>
        this.groupPermissionsService
          .deleteGroupPermissions(action.groupPermissionIds)
          .pipe(
            map(() =>
              GroupPermissionsActions.deleteGroupPermissionsSuccess(
                action.groupPermissionIds
              )
            ),
            catchError((error) =>
              of(
                GroupPermissionsActions.deleteGroupPermissionsFailure({ error })
              )
            )
          )
      )
    )
  );

  loadAdminUnassignedGroupPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupPermissionsActions.loadAdminUnassignedGroupPermissions),
      mergeMap((action) =>
        this.groupPermissionsService
          .getAdminUnassignedGroupPermissions(action.groupId)
          .pipe(
            map((groupPermissions) =>
              GroupPermissionsActions.loadAdminUnassignedGroupPermissionsSuccess(
                groupPermissions
              )
            ),
            catchError((error) =>
              of(
                GroupPermissionsActions.loadAdminUnassignedGroupPermissionsFailure(
                  { error }
                )
              )
            )
          )
      )
    )
  );

  loadClientUnassignedGroupPermissionS$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupPermissionsActions.loadClientUnassignedGroupPermissions),
      mergeMap((action) =>
        this.groupPermissionsService
          .getClientUnassignedGroupPermissions(action.groupId)
          .pipe(
            map((groupPermissions) =>
              GroupPermissionsActions.loadClientUnassignedGroupPermissionsSuccess(
                groupPermissions
              )
            ),
            catchError((error) =>
              of(
                GroupPermissionsActions.loadClientUnassignedGroupPermissionsFailure(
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
          GroupPermissionsActions.createGroupPermissionsSuccess,
          GroupPermissionsActions.deleteGroupPermissionsSuccess
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private groupPermissionsService: GroupPermissionsService,
    private store: Store<fromGroupPermissions.GroupPermissionsPartialState>
  ) {}
}
