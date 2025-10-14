/**
 * Interface for the 'WorldCheck' data
 */
export interface WorldCheckEntity {
  country?: string;
  createdBy: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  createdDate: string;
  version: number;
  caseSystemId: string;
  caseId: string;
  fullName: string;
  entityType: string;
  wcResult: WcResult[];
  ongoingScreening: boolean;
}

export interface WcResult {
  resultId: string;
  categories: string;
  category: string;
  countryLinks: string;
  creationDate: string;
  gender: string;
  matchScore: number;
  matchStrength: string;
  matchedNameType: string;
  matchedTerm: string;
  modificationDate: string;
  primaryName: string;
  providerType: string;
  referenceId: string;
  sources: string;
  submittedTerm: string;
  resolution: string;
  remark: string;
  status: string;
  risk: string;
  reason: string;
}

export interface WorldCheckCreateContext {
  caseId: string;
  caseScreeningState: CaseScreeningState;
  entityType: string;
  groupId: string;
  name: string;
  nameTransposition: boolean;
  providerTypes: string[];
  secondaryFields: SecondaryField[];
}

export interface WorldCheckCreateContext {
  dateOfBirth?: string;
  fullName: string;
  searchType: string;
  gender?: string;
  nationality: string;
}

export interface WorldCheckResolveContext {
  request: Request;
  caseSystemId: string;
}

export interface Request {
  reasonId: string;
  resolutionRemark: string;
  resultIds: string[];
  riskId: string;
  statusId: string;
}

export interface SecondaryField {
  typeId: string;
  value: string;
}

export interface CaseScreeningState {
  WATCHLIST: string;
}

export interface Creator {
  userId: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  status: string;
}

export interface Modifier {
  userId: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  status: string;
}

export interface ResultReview {
  reviewRequired: boolean;
  reviewRequiredDate: string;
  reviewRemark?: any;
  reviewDate?: any;
}

export interface Event {
  address?: any;
  allegedAddresses: any[];
  day?: number;
  fullDate: string;
  month?: number;
  type: string;
  year: number;
}

export interface Country {
  code: string;
  name: string;
}

export interface CountryLink {
  country: Country;
  countryText: string;
  type: string;
}

export interface Country2 {
  code: string;
  name: string;
}

export interface LocationType {
  country: Country2;
  name: string;
  type: string;
}

export interface IdentityDocument {
  entity?: any;
  expiryDate?: any;
  issueDate?: any;
  issuer: string;
  locationType: LocationType;
  number: string;
  type: string;
}

export interface Result {
  resultId: string;
  referenceId: string;
  matchScore: number;
  matchStrength: string;
  matchedTerm: string;
  submittedTerm: string;
  matchedNameType: string;
  secondaryFieldResults: any[];
  sources: string[];
  categories: string[];
  creationDate: string;
  modificationDate: string;
  resolution?: any;
  resultReview: ResultReview;
  primaryName: string;
  events: Event[];
  countryLinks: CountryLink[];
  identityDocuments: IdentityDocument[];
  category: string;
  providerType: string;
  gender: string;
}

export interface Countries {
  [index: string]: string
}

export interface ResolutionFields {
  statuses: Status[]
  risks: Risk[]
  reasons: Reason[]
}

export interface Status {
  id: string
  label: string
  type: string
}

export interface Risk {
  id: string
  label: string
  type: any
}

export interface Reason {
  id: string
  label: string
  type: any
}

export interface Toolkit {
  reasons: Reason[];
  risks: Risk[];
  statuses: Status[];
}