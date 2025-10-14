/**
 * Interface for the 'PropertyOwnerships' data
 */
export interface PropertyOwnershipsEntity {
  id?: string | number; // Primary ID
  createdBy: string;
  createdDate: string;
  code: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  value: number;
  version: string;
}
