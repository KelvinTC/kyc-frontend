/**
 * Interface for the 'SearchPurposes' data
 */
export interface SearchPurposesEntity {
  id?: string | number; // Primary ID
  createdBy: string;
  createdDate: string;
  code: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  value: string;
  version: string;
}
