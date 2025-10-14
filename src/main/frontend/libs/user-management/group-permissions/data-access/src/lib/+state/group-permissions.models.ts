/**
 * Interface for the 'GroupPermissions' data
 */
export interface GroupPermissionsEntity {
  createdBy: string;
  createdDate: string;
  group: Group;
  id: number;
  lastModifiedBy: string;
  lastModifiedDate: string;
  permission: Permission;
  version: number;
}

export interface Group {
  createdBy: string;
  createdDate: string;
  id: number;
  lastModifiedBy: string;
  lastModifiedDate: string;
  name: string;
  tenantId: string;
  version: number;
}

export interface Permission {
  clientAccessible: boolean;
  createdBy: string;
  createdDate: string;
  description: string;
  id: number;
  lastModifiedBy: string;
  lastModifiedDate: string;
  name: string;
  version: number;
}
