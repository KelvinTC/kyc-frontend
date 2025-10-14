/**
 * Interface for the 'Tenants' data
 */
export interface TenantsEntity {
  createdBy: string;
  lastModifiedBy: string;
  lastModifiedDate: Date;
  createdDate: Date;
  version: number;
  branchCode: string;
  branchName: string;
}

export interface tenantContext {
  branchCode: string;
  branchName: string;
}

export interface TenantDeactivationContext {
  reasonForDeactivation: string
}
