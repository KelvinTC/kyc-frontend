/**
 * Interface for the 'PassportCheck' data
 */
export interface PassportCheckEntity {
  id?: string | number;
  givenName: string;
  lastName: string;
  gender: string;
  dateOfBirth: string;
  issuingState: string;
  nationality: string;
  identificationNumber: string;
  dateOfExpiry: string;
  documentType: string;
  createdBy: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  createdDate: string;
  version: number;
  isConformICAO: boolean;
  content: string;
  valid?: boolean
}

export interface PassportCheckResponse {
  lines: string[];
  isConformICAO: boolean;
}
