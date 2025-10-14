/**
 * Interface for the 'Nationalities' data
 */
export interface NationalitiesEntity {
  id?: string | number; // Primary ID
  createdBy: string;
  createdDate: string;
  code: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  value: number;
  version: string;
}
