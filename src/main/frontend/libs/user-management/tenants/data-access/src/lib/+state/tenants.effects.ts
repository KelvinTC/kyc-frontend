/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { select, Store } from '@ngrx/store';
import { fetch } from '@nrwl/angular';
import { of } from 'rxjs';
import { concatMap, withLatestFrom, mergeMap, map, catchError, share, exhaustMap } from 'rxjs/operators';
import { TenantsService } from '../services/tenants.service';

import * as TenantsSelectors from './tenants.selectors';
import * as TenantsActions from './tenants.actions';
import * as fromTenants from './tenants.reducer';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class TenantsEffects {
  loadTenantsList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TenantsActions.getPaginatedTenants),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(TenantsSelectors.getCurrentPageState))
          )
        )
      ),
      mergeMap(([action, page]) =>
        this.tenantsService
          .getPaginatedTenants(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? Math.round(action.state.page.from! / action.state.page.size!)
                : page
            )
          )
          .pipe(
            map((tenantObject) =>
              TenantsActions.getPaginatedTenantsSuccess({
                tenants: tenantObject.content,
                total: tenantObject.totalElements,
                page: tenantObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(TenantsActions.getPaginatedTenantsFailure({ error }))
            )
          )
      )
    )
  );

  createTenant$ = createEffect(() =>
  this.actions$.pipe(
    ofType(TenantsActions.createTenant),
    mergeMap((action) =>
      this.tenantsService.createTenant(action.tenantDetails).pipe(
        map((tenant) => TenantsActions.createTenantSuccess({tenant})),
        catchError((error) => of(TenantsActions.createTenantFailure({ error })))
      )
    )
  )
);

updateTenant$ = createEffect(() =>
this.actions$.pipe(
  ofType(TenantsActions.updateTenant),
  mergeMap((action) =>
    this.tenantsService.updateTenant(action.tenantId.toString(),action.tenantDetails).pipe(
      map((tenant) => TenantsActions.updateTenantSuccess({tenant})),
      catchError((error) => of(TenantsActions.updateTenantFailure({ error })))
    )
  )
)
);

deleteTenant$ = createEffect(() =>
this.actions$.pipe(
  ofType(TenantsActions.deleteTenant),
  mergeMap((action) =>
    this.tenantsService.deleteTenant(action.tenantId.toString()).pipe(
      map(() => TenantsActions.deleteTenantSuccess()),
      catchError((error) => of(TenantsActions.deleteTenantFailure({ error })))
    )
  )
)
);

activateTenant$ = createEffect(() =>
this.actions$.pipe(
  ofType(TenantsActions.activateTenant),
  mergeMap((action) =>
    this.tenantsService
      .activateTenant(action.tenantId.toString())
      .pipe(
        map((tenant) => TenantsActions.activateTenantSuccess({tenant})),
        catchError((error) =>
          of(TenantsActions.activateTenantFailure({ error }))
        )
      )
  ),
  share()
)
);

deactivateTenant$ = createEffect(() =>
this.actions$.pipe(
  ofType(TenantsActions.deactivateTenant),
  mergeMap((action) =>
    this.tenantsService
      .deactivateTenant(action.tenantId.toString(), action.tenantDeactivationContext)
      .pipe(
        map((tenant) => TenantsActions.deactivateTenantSuccess({tenant})),
        catchError((error) =>
          of(TenantsActions.deactivateTenantFailure({ error }))
        )
      )
  ),
  share()
)
);

loadTenantRecordHistoryList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TenantsActions.getPaginatedTenantRecordHistory),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(TenantsSelectors.getCurrentPageState))
          )
        )
      ),
      mergeMap(([action, page]) =>
        this.tenantsService
          .getPaginatedTenantRecordHistory(
            action.tenantId.toString(),
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? Math.round(action.state.page.from! / action.state.page.size!)
                : page
            )
          )
          .pipe(
            map((tenantObject) =>
              TenantsActions.getPaginatedTenantRecordHistorySuccess({
                tenants: tenantObject.content,
                total: tenantObject.totalElements,
                page: tenantObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(TenantsActions.getPaginatedTenantRecordHistoryFailure({ error }))
            )
          )
      )
    )
  );

  loadAllTenants$ = createEffect(() =>
  this.actions$.pipe(
    ofType(TenantsActions.getAllTenants),
    exhaustMap(() =>
      this.tenantsService.getAllTenants().pipe(
        map((tenants) => TenantsActions.getAllTenantsSuccess({ tenants })),
        catchError((error) => of(TenantsActions.getAllTenantsFailure({ error })))
      )
    )
  )
);


  constructor(
    private readonly actions$: Actions,
    private tenantsService: TenantsService,
    private store: Store<fromTenants.TenantsPartialState>
    ) {}
}
