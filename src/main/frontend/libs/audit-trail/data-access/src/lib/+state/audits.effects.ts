/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { fetch } from '@nrwl/angular';

import * as fromAudits from './audits.reducer';
import * as AuditsActions from './audits.actions';
import {
  concatMap,
  withLatestFrom,
  exhaustMap,
  map,
  catchError,
} from 'rxjs/operators';
import { of } from 'rxjs';
import { select, Store } from '@ngrx/store';
import * as AuditsSelectors from './audits.selectors';
import { AuditsService } from '../services/audits.service';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class AuditsEffects {
  loadAudits$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuditsActions.loadAudits),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(AuditsSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.auditsService
          .getPaginatedAudits(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((auditsObject) =>
              AuditsActions.loadAuditsSuccess({
                audits: auditsObject.content,
                total: auditsObject.totalElements,
                page: auditsObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(AuditsActions.loadAuditsFailure({ error }))
            )
          )
      )
    )
  );

  loadAdminAudits$ = createEffect(() =>
  this.actions$.pipe(
    ofType(AuditsActions.loadAdminAudits),
    concatMap((action) =>
      of(action).pipe(
        withLatestFrom(
          this.store.pipe(select(AuditsSelectors.getCurrentPageState))
        )
      )
    ),
    exhaustMap(([action, page]) =>
      this.auditsService
        .getPaginatedAdminAudits(
          action.tenantId.toString(),
          Utilities.formatDatagridState(
            action.state,
            action.state.page
              ? action.state.page.from! / action.state.page.size!
              : page
          )
        )
        .pipe(
          map((auditsObject) =>
            AuditsActions.loadAdminAuditsSuccess({
              audits: auditsObject.content,
              total: auditsObject.totalElements,
              page: auditsObject.pageable.pageNumber,
            })
          ),
          catchError((error) =>
            of(AuditsActions.loadAdminAuditsFailure({ error }))
          )
        )
    )
  )
);





  constructor(
    private actions$: Actions,
    private auditsService: AuditsService,
    private store: Store<fromAudits.AuditsPartialState>
  ) {}
}
