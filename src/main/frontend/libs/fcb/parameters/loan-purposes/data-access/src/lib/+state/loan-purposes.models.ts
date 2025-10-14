/**
 * Interface for the 'LoanPurposes' data
 */
export interface LoanPurposesEntity {
  id?: string | number; // Primary ID
  createdBy: string;
  createdDate: string;
  code: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  value: number;
  version: string;
}
