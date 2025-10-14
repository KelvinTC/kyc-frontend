/**
 * Interface for the 'PropertyDensities' data
 */
export interface PropertyDensitiesEntity {
  id?: string | number; // Primary ID
  createdBy: string;
  createdDate: string;
  code: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  value: number;
  version: string;
}
