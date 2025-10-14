import { Injectable } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { select, Store, Action } from '@ngrx/store';

import * as TenantsActions from './tenants.actions';
import { tenantContext, TenantDeactivationContext } from './tenants.models';
import * as fromTenants from './tenants.reducer';
import * as TenantsSelectors from './tenants.selectors';

@Injectable()
export class TenantsFacade {
  loaded$ = this.store.pipe(select(TenantsSelectors.getTenantsLoaded));
  allTenants$ = this.store.pipe(select(TenantsSelectors.getAllTenants));
  selectedTenant$ = this.store.pipe(select(TenantsSelectors.getSelectedTenant));
  loading$ = this.store.pipe(select(TenantsSelectors.getTenantsLoadingState));
  totalTenants$ = this.store.pipe(select(TenantsSelectors.getTotalTenants));
  btnState$ = this.store.pipe(select(TenantsSelectors.getBtnState));
 
  constructor(private store: Store<fromTenants.TenantsPartialState>) {}

  getPaginatedTenants(state: ClrDatagridStateInterface){
    this.store.dispatch(
      TenantsActions.getPaginatedTenants({state})
    );
  }

  createTenant(tenantDetails: tenantContext){
    this.store.dispatch(
      TenantsActions.createTenant({tenantDetails})
    );
  }

  updateTenant(tenantId: string | number,tenantDetails: tenantContext){
    this.store.dispatch(
      TenantsActions.updateTenant({tenantId,tenantDetails})
    );
  }

  activateTenant(tenantId: string | number){
    this.store.dispatch(
      TenantsActions.activateTenant({tenantId})
    );
  }

  deleteTenant(tenantId: string | number){
    this.store.dispatch(
      TenantsActions.deleteTenant({tenantId})
    );
  }

  deactivateTenant(tenantId: string | number, tenantDeactivationContext: TenantDeactivationContext){
    this.store.dispatch(
      TenantsActions.deactivateTenant({tenantId, tenantDeactivationContext})
    );
  }

  getPaginatedTenantRecordHistory(tenantId: string | number, state: ClrDatagridStateInterface){
    this.store.dispatch(
      TenantsActions.getPaginatedTenantRecordHistory({tenantId,state})
    );
  }

  getAllTenants(){
    this.store.dispatch(
      TenantsActions.getAllTenants()
    );
  }
}
