/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import {
  mergeMap,
  map,
  catchError,
  exhaustMap,
  concatMap,
  withLatestFrom
} from 'rxjs/operators';
import { of } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { MediaCheckService } from '../services/media-check.service';
import { Utilities } from '@kyc/shared/utils';

import * as MediaCheckActions from './media-check.actions';
import * as fromMediaCheck from './media-check.reducer';
import * as MediaCheckSelectors from './media-check.selectors';

@Injectable()
export class MediaCheckEffects {
  loadAllMediaCheck$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MediaCheckActions.getAllMediaCheck),
      exhaustMap((action) =>
        this.mediaCheckService.getAllMediaCheck(action.caseSystemId).pipe(
          map((mediaCheck) => MediaCheckActions.getAllMediaCheckSuccess({ mediaCheck })),
          catchError((error) =>
            of(MediaCheckActions.getAllMediaCheckFailure({ error }))
          )
        )
      )
    )
  );


  loadMediaCheckList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MediaCheckActions.getPaginatedMediaCheck),
      concatMap((action) =>
        of(action).pipe(
          withLatestFrom(
            this.store.pipe(select(MediaCheckSelectors.getCurrentPageState))
          )
        )
      ),
      exhaustMap(([action, page]) =>
        this.mediaCheckService
          .getPaginatedMediaCheck(
            action.caseSystemId,
            Utilities.formatDatagridState(
              action.state,
              action.state?.page
                ? action.state.page.from! / action.state.page.size!
                : page
            )
          )
          .pipe(
            map((mediaesObject) =>
              MediaCheckActions.getPaginatedMediaCheckSuccess({
                mediaCheck: mediaesObject.content,
                total: mediaesObject.totalElements,
                page: mediaesObject.pageable.pageNumber,
              })
            ),
            catchError((error) =>
              of(MediaCheckActions.getPaginatedMediaCheckFailure({ error }))
            )
          )
      )
    )
  );


  getMediaCheckById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MediaCheckActions.getMediaCheckById),
      mergeMap((action) =>
        this.mediaCheckService.getMediaCheckById(action.caseSystemId,action.articleId).pipe(
          map((mediaCheckDetails) => MediaCheckActions.getMediaCheckByIdSuccess({mediaCheckDetails})),
          catchError((error) => of(MediaCheckActions.getMediaCheckByIdFailure({ error })))
        )
      )
    )
  );



  constructor(
    private actions$: Actions,
    private mediaCheckService: MediaCheckService,
    private store: Store<fromMediaCheck.MediaCheckPartialState>
  ) {}
}
