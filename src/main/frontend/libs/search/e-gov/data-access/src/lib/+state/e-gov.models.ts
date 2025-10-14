/**
 * Interface for the 'EGov' data
 */
export interface EGovEntity {
  id?: string | number; // Primary ID
  personNo: string;
  status: string;
  surname: string;
  firstname: string;
  sex: string;
  dateOfBirth: string;
  dateOfDeath: string;
  birthPlace: string;
}

export interface EGovResponse {
  successful: boolean;
  batchId: string;
} 

export interface EGovBatchesEntity {
  id?: string | number;
  createdBy: string;
  lastModifiedBy: string;
  lastModifiedDate: Date;
  createdDate: Date;
  version: number;
  fileName: string;
  fileId: string;
  fileLink: string;
  fileStatus: string;
  idFreq: number;
}
