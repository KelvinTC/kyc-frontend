import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from '@angular/router';
import { FcbFacade, FcbEntity } from '@kyc/search/fcb/data-access';

import { Observable, of } from 'rxjs';
import { catchError, filter, switchMap, take, tap } from 'rxjs/operators';

// other imports

@Injectable({
  providedIn: 'root'
})
export class FcbGuard implements CanActivate {
  constructor(private facade: FcbFacade) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    const { entityId } = route.params;
    return this.getFcb(entityId).pipe(
      switchMap(() => of(true)),
      catchError(() => of(false))
    );
  }

  private getFcb(entityId: string) {
    return this.facade.selectedFcb$.pipe(
      tap(data => this.prefetch(data,entityId)),
      filter(data => !!data),
      take(1)
    );
  }

  private prefetch(fcb: FcbEntity, entityId: string) {
    if (!fcb) {
      this.facade.getFcbById(entityId);
    }
  }
}
