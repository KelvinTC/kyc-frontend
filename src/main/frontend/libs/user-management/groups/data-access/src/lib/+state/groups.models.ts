/**
 * Interface for the 'Groups' data
 */
export interface GroupsEntity {
  createdBy: string;
  createdDate: string;
  id: number;
  lastModifiedBy: string;
  lastModifiedDate: string;
  name: string;
  tenantId: string;
  version: number;
}
