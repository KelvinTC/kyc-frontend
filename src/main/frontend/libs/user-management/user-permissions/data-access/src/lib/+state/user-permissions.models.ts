/**
 * Interface for the 'UserPermissions' data
 */
export interface UserPermissionsEntity {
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
