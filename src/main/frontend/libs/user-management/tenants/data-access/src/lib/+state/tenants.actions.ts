import { createAction, props } from '@ngrx/store';
import { TenantsEntity, tenantContext, TenantDeactivationContext } from './tenants.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedTenants = createAction(
  '[Tenants/API] Get Tenants List',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedTenantsSuccess = createAction(
  '[Tenants/API]  Get Tenants List Success',
  props<{ tenants: TenantsEntity[];  total: number; page: number }>()
);

export const getPaginatedTenantsFailure = createAction(
  '[Tenants/API]  Get Tenants List Failure',
  props<{ error: Error }>()
);

export const createTenant = createAction(
  '[Tenants/API] Create Tenant',
  props<{ tenantDetails: tenantContext }>()
);

export const createTenantSuccess = createAction(
  '[Tenants/API]  Create Tenant Success',
  props<{ tenant: TenantsEntity }>()
);

export const createTenantFailure = createAction(
  '[Tenants/API]  Create Tenant Failure',
  props<{ error: Error }>()
);

export const updateTenant = createAction(
  '[Tenants/API] Update Tenant',
  props<{ tenantId: string | number, tenantDetails: tenantContext }>()
);

export const updateTenantSuccess = createAction(
  '[Tenants/API]  Update Tenant Success',
  props<{ tenant: TenantsEntity }>()
);

export const updateTenantFailure = createAction(
  '[Tenants/API] Update Tenant Failure',
  props<{ error: Error }>()
);

export const activateTenant = createAction(
  '[Tenants/API] Activate Tenant',
  props<{ tenantId: string | number }>()
);

export const activateTenantSuccess = createAction(
  '[Tenants/API]  Activate Tenant Success',
  props<{ tenant: TenantsEntity }>()
);

export const activateTenantFailure = createAction(
  '[Tenants/API]  Activate Tenant Failure',
  props<{ error: Error }>()
);

export const deactivateTenant = createAction(
  '[Tenants/API] Deactivate Tenant',
  props<{ tenantId: string | number, tenantDeactivationContext: TenantDeactivationContext }>()
);

export const deactivateTenantSuccess = createAction(
  '[Tenants/API]  Deactivate Tenant Success',
  props<{ tenant: TenantsEntity }>()
);

export const deactivateTenantFailure = createAction(
  '[Tenants/API]  Deactivate Tenant Failure',
  props<{ error: Error }>()
);

export const deleteTenant = createAction(
  '[Tenants/API] Delete Tenant',
  props<{ tenantId: string | number }>()
);

export const deleteTenantSuccess = createAction(
  '[Tenants/API]  Delete Tenant Success'
);

export const deleteTenantFailure = createAction(
  '[Tenants/API]  Delete Tenant Failure',
  props<{ error: Error }>()
);

export const getPaginatedTenantRecordHistory = createAction(
  '[Tenants/API] Get Tenant Record History List',
  props<{ tenantId: string | number, state: ClrDatagridStateInterface }>()
);

export const getPaginatedTenantRecordHistorySuccess = createAction(
  '[Tenants/API]  Get Tenant Record History List Success',
  props<{ tenants: TenantsEntity[]; total: number; page: number }>()
);

export const getPaginatedTenantRecordHistoryFailure = createAction(
  '[Tenants/API]  Get Tenant Record History List Failure',
  props<{ error: Error }>()
);

export const getAllTenants = createAction(
  '[Tenants/API] Get All Tenants'
);

export const getAllTenantsSuccess = createAction(
  '[Tenants/API]  Get All Tenants Success',
  props<{ tenants: TenantsEntity[] }>()
);

export const getAllTenantsFailure = createAction(
  '[Tenants/API]  Get All Tenants Failure',
  props<{ error: Error }>()
);

