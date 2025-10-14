/**
 * Interface for the 'Permissions' data
 */
export interface PermissionsEntity {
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
