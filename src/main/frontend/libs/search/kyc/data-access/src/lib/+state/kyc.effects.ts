/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';

import * as fromKyc from './kyc.reducer';
import * as KycActions from './kyc.actions';
import * as KycSelectors from './kyc.selectors';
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
import { KycService } from '../services/kyc.service';
import { Utilities } from '@kyc/shared/utils';

@Injectable()
export class KycEffects {
  loadAllKyc$ = createEffect(() =>
    this.actions$.pipe(
      ofType(KycActions.getAllKyc),
      exhaustMap(() =>
        this.kycService.getAllKyc().pipe(
          map((kyc) => KycActions.getAllKycSuccess({ kyc })),
          catchError((error) =>
            of(KycActions.getAllKycFailure({ error }))
          )
        )
      )
    )
  );

  loadKycList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(KycActions.getPaginatedKyc),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(KycSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.kycService
          .getPaginatedKyc(
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((kycObject) =>
              KycActions.getPaginatedKycSuccess({
                kyc: kycObject.content,
                total: kycObject.totalElements,
                page: kycObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(KycActions.getPaginatedKycFailure({ error }))
            )
          )
      )
    )
  );



  createKyc$ = createEffect(() =>
    this.actions$.pipe(
      ofType(KycActions.createKyc),
      mergeMap((action) =>
        this.kycService.createKyc(action.kycDetails).pipe(
          map((kycDetails) => KycActions.createKycSuccess({kycDetails})),
          catchError((error) => of(KycActions.createKycFailure({ error })))
        )
      )
    )
  );



  updateKyc$ = createEffect(() =>
    this.actions$.pipe(
      ofType(KycActions.updateKyc),
      mergeMap((action) =>
        this.kycService.updateKyc(action.kycId,action.kycDetails).pipe(
          map((kycDetails) => KycActions.updateKycSuccess({kycDetails})),
          catchError((error) => of(KycActions.updateKycFailure({ error })))
        )
      )
    )
  );

  getKycById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(KycActions.getKycById),
      mergeMap((action) =>
        this.kycService.getKycById(action.kycId).pipe(
          map((kycDetails) => KycActions.getKycByIdSuccess({kycDetails})),
          catchError((error) => of(KycActions.getKycByIdFailure({ error })))
        )
      )
    )
  );


  onSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          KycActions.createKycSuccess,
          KycActions.updateKycSuccess,
        ),
        tap(() => Utilities.displayToast('success'))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private kycService: KycService,
    private store: Store<fromKyc.KycPartialState>
  ) {}
}
