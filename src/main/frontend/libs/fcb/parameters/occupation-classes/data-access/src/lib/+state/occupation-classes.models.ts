/**
 * Interface for the 'OccupationClasses' data
 */
export interface OccupationClassesEntity {
  id?: string | number; // Primary ID
  createdBy: string;
  createdDate: string;
  code: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  value: number;
  version: string;
}
