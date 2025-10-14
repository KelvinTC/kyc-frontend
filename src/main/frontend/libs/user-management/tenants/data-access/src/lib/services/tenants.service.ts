import { Injectable } from '@angular/core';
import {
  TenantsEntity,
  tenantContext,
  TenantDeactivationContext
} from '../+state/tenants.models';
import {
  Page,
  RegistryApiService,
} from '@kyc/shared/data-access';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TenantsService {

  constructor(private apiService: RegistryApiService) {}

  getPaginatedTenants(filters?: any){
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<TenantsEntity>>(
      `/api/admin/costcentres`,
      httpParams
    );
  }

  createTenant(tenantDetails: tenantContext){
    return this.apiService.post<TenantsEntity>(`/api/admin/add/costcenter`,tenantDetails)
  }

  updateTenant(tenantId: string, tenantDetails: tenantContext){
    return this.apiService.put<TenantsEntity>(
      `/admin/v1/tenants/${tenantId}`,
      tenantDetails
    );
  }

  activateTenant(tenantId: string){
    return this.apiService.post<TenantsEntity>(`/admin/v1/tenants/${tenantId}/activate`,{})
  }

  deactivateTenant(tenantId: string, tenantDeactivationContext: TenantDeactivationContext){
    return this.apiService.post<TenantsEntity>(`/admin/v1/tenants/${tenantId}/deactivate`,tenantDeactivationContext)
  }

  deleteTenant(tenantId: string){
    return this.apiService.delete(`/api/admin/costcenter/${tenantId}`)
  }

  getPaginatedTenantRecordHistory(tenantId: string,filters?: any){
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<TenantsEntity>>(
      `/admin/v1/tenants/${tenantId}/history`,
      httpParams
    );
  }

  getAllTenants(){
    return this.apiService.get<TenantsEntity[]>(
      `/api/admin/branches`
    );
  }

}
