/**
 * Interface for the 'Fcb' data
 */
export interface FcbEntity {
  id?: string;
  date?: string;
  email?: string;
  fullName?: string;
  gender?: string;
  license?: string;
  married?: string;
  mobile?: string;
  nationalID?: string;
  nationality?: string;
  passport?: string;
  phone?: string;
  score?: number;
  status?: string;
  subscriber?: string;
  username?: string;
  dateCreated?: string;
  dob?: string;
  code2?: number;
  active: any[];
  additionalInfo?: any;
  addresses: Address[];
  code: number;
  directorships: Directorship[];
  exposures: any[];
  inactive: Inactive[];
  individual: string;
  searches: Search[];
  report: Report;
  response?: Response;
  fcbResponse?: FcbResponse;
}

export interface Address {
  building?: any;
  city: string;
  country: string;
  dateSearched?: any;
  propertyDensity?: any;
  propertyStatus?: any;
  streetName?: any;
  streetNo?: any;
  suburb: string;
}

export interface Directorship {
  company_name: string;
  trade_name: string;
  registration_number: string;
  dof: string;
  status: string;
  date_searched: string;
}

export interface Inactive {
  counterparty: string;
  branch: string;
  amount: string;
  event_type: string;
  currency: string;
  comment: string;
}

export interface Search {
  branchName?: any;
  dateSearched?: any;
  score: number;
  searchPurpose?: any;
  status: string;
  subscriberName?: any;
  subscriberShortName?: any;
}

export interface Report {
  id: string;
  dob: string;
  DOB: string;
  Date: string;
  email: string;
  Full_Name: string;
  Gender: string;
  License: string;
  Married: string;
  Mobile: string;
  National_ID: string;
  Nationality: string;
  Passport: string;
  Phone: string;
  Score: number;
  Status: string;
  Subscriber: string;
  User: string;
}

export interface Response {
  active: any[];
  additionalInfo?: any;
  addresses: Address[];
  code: number;
  directorships: Directorship[];
  exposures: any[];
  inactive: Inactive[];
  individual: string;
  searches: Search[];
  report: Report;
}

export interface FcbResponse {
  id: string;
  date: string;
  email: string;
  fullName: string;
  gender: string;
  license: string;
  married: string;
  mobile: string;
  nationalID: string;
  nationality: string;
  passport: string;
  phone: string;
  score: number;
  status: string;
  subscriber: string;
  user: string;
  search_purpose: string;
  drivers_licence: string;
  streetno: string;
  streetname: string;
  building: string;
  suburb: string;
  pbag: string;
  city: string;
  telephone: string;
  ind_email: string;
  property_density: string;
  property_status: string;
  occupation_class: string;
  employer: string;
  employer_industry: string;
  salary_band: string;
  loan_purpose: string;
  loan_amount: string;
  username: string;
  dateCreated: string;
  dob: string;
}

