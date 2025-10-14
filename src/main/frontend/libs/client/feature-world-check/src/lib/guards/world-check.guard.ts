import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from '@angular/router';
import { WorldCheckFacade, WorldCheckEntity } from '@kyc/search/world-check/data-access';

import { Observable, of } from 'rxjs';
import { catchError, filter, switchMap, take, tap } from 'rxjs/operators';

// other imports

@Injectable({
  providedIn: 'root'
})
export class WorldCheckGuard implements CanActivate {
  constructor(private facade: WorldCheckFacade) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    const { caseSystemId } = route.params;
    return this.getWorldCheck(caseSystemId).pipe(
      switchMap(() => of(true)),
      catchError(() => of(false))
    );
  }

  private getWorldCheck(caseSystemId: string) {
    return this.facade.selectedWorldCheck$.pipe(
      tap(data => this.prefetch(data, caseSystemId)),
      filter(data => !!data),
      take(1)
    );
  }

  private prefetch(worldcheck: WorldCheckEntity,caseSystemId: string) {
    this.facade.getWorldCheckById(caseSystemId);
    // if (!worldcheck) {
    //   this.facade.getWorldCheckById(caseSystemId);
    // }
  }
}
