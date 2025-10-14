/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as fromGroups from './groups.reducer';
import * as GroupsActions from './groups.actions';
import * as GroupsSelectors from './groups.selectors';
import {
  mergeMap,
  map,
  catchError,
  exhaustMap,
  concatMap,
  withLatestFrom,
  tap,
} from 'rxjs/operators';
import { of } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { GroupsService } from '../services/groups.service';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class GroupsEffects {
  loadAllGroups$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.getAllGroups),
      exhaustMap(() =>
        this.groupsService.getAllGroups().pipe(
          map((groups) => GroupsActions.getAllGroupsSuccess({ groups })),
          catchError((error) =>
            of(GroupsActions.getAllGroupsFailure({ error }))
          )
        )
      )
    )
  );

  loadAllClientGroups$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.getAllClientGroups),
      exhaustMap(() =>
        this.groupsService.getAllClientGroups().pipe(
          map((groups) => GroupsActions.getAllClientGroupsSuccess({ groups })),
          catchError((error) =>
            of(GroupsActions.getAllClientGroupsFailure({ error }))
          )
        )
      )
    )
  );

  loadGroupList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.getPaginatedGroups),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(GroupsSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.groupsService
          .getPaginatedGroups(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((groupsObject) =>
              GroupsActions.getPaginatedGroupsSuccess({
                groups: groupsObject.content,
                total: groupsObject.totalElements,
                page: groupsObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(GroupsActions.getPaginatedGroupsFailure({ error }))
            )
          )
      )
    )
  );

  loadClientGroupList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.getPaginatedClientGroups),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(GroupsSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.groupsService
          .getClientGroupsPaginated(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((groupsObject) =>
              GroupsActions.getPaginatedClientGroupsSuccess({
                groups: groupsObject.content,
                total: groupsObject.totalElements,
                page: groupsObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(GroupsActions.getPaginatedClientGroupsFailure({ error }))
            )
          )
      )
    )
  );

  createGroup$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.createGroup),
      mergeMap((action) =>
        this.groupsService.createGroup(action.groupDetails).pipe(
          map((group) => GroupsActions.createGroupSuccess(group)),
          catchError((error) => of(GroupsActions.createGroupFailure({ error })))
        )
      )
    )
  );

  createClientGroup$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.createClientGroup),
      mergeMap((action) =>
        this.groupsService.createClientGroup(action.groupDetails).pipe(
          map((group) => GroupsActions.createClientGroupSuccess(group)),
          catchError((error) =>
            of(GroupsActions.createClientGroupFailure({ error }))
          )
        )
      )
    )
  );

  updateGroup$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.updateGroup),
      mergeMap((action) =>
        this.groupsService.updateGroup(action.groupDetails).pipe(
          map((group) => GroupsActions.updateGroupSuccess(group)),
          catchError((error) => of(GroupsActions.updateGroupFailure({ error })))
        )
      )
    )
  );

  updateClientGroup$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.updateClientGroup),
      mergeMap((action) =>
        this.groupsService.updateClientGroup(action.groupDetails).pipe(
          map((group) => GroupsActions.updateClientGroupSuccess(group)),
          catchError((error) =>
            of(GroupsActions.updateClientGroupFailure({ error }))
          )
        )
      )
    )
  );

  deleteGroup$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GroupsActions.deleteGroup),
      mergeMap((action) =>
        this.groupsService.deleteGroup(action.groupId).pipe(
          map(() => GroupsActions.deleteGroupSuccess()),
          catchError((error) => of(GroupsActions.deleteGroupFailure({ error })))
        )
      )
    )
  );

  deleteClientGroup$ = createEffect(() =>
  this.actions$.pipe(
    ofType(GroupsActions.deleteClientGroup),
    mergeMap((action) =>
      this.groupsService.deleteClientGroup(action.groupId).pipe(
        map(() => GroupsActions.deleteClientGroupSuccess()),
        catchError((error) => of(GroupsActions.deleteClientGroupFailure({ error })))
      )
    )
  )
);

  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          GroupsActions.createGroupSuccess,
          GroupsActions.createClientGroupSuccess,
          GroupsActions.updateGroupSuccess,
          GroupsActions.updateClientGroupSuccess,
          GroupsActions.deleteGroupSuccess
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private groupsService: GroupsService,
    private store: Store<fromGroups.GroupsPartialState>
  ) {}
}
