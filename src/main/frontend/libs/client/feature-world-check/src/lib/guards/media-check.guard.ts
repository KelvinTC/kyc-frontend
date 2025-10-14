import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from '@angular/router';
import { MediaCheckFacade, MediaCheckEntity, FullArticle } from '@kyc/search/media-check/data-access';

import { Observable, of } from 'rxjs';
import { catchError, filter, switchMap, take, tap } from 'rxjs/operators';

// other imports

@Injectable({
  providedIn: 'root'
})
export class MediaCheckGuard implements CanActivate {
  constructor(private facade: MediaCheckFacade) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    const { articleId } = route.params;
    const { caseSystemId } = route.params;
    console.log(caseSystemId,articleId);
    return this.getMediaCheck(caseSystemId, articleId).pipe(
      switchMap(() => of(true)),
      catchError(() => of(false))
    );
  }

  private getMediaCheck(caseSystemId: string, articleId: string) {
    return this.facade.selectedMediaCheck$.pipe(
      tap(data => this.prefetch(data,caseSystemId,articleId)),
      filter(data => !!data),
      take(1)
    );
  }

  private prefetch(mediacheck: FullArticle,caseSystemId: string, articleId: string) {
    this.facade.getMediaCheckById(caseSystemId,articleId);
    // if (!mediacheck) {
    //   this.facade.getMediaCheckById(caseSystemId,articleId);
    // }
  }
}
