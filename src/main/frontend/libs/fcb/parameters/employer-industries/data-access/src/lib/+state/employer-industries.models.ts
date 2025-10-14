/**
 * Interface for the 'EmployerIndustries' data
 */
export interface EmployerIndustriesEntity {
  id: string | number; // Primary ID
  createdBy: string;
  createdDate: string;
  employerCode: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  value: number;
  version: string;
}
