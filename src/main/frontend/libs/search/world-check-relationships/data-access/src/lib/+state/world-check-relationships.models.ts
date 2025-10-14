/**
 * Interface for the 'WorldCheckRelationships' data
 */
export interface WorldCheckRelationshipsEntity {
  actions: any[];
  active: boolean;
  addresses: Address[];
  age: string;
  ageAsOfDate: Date;
  associates: Associate[];
  category: string;
  comments?: any;
  contacts: any[];
  countryLinks: CountryLink[];
  creationDate: Date;
  deletionDate?: any;
  description?: any;
  details: Detail[];
  entityId: string;
  entityType: string;
  events: Event[];
  externalImportId: string;
  files: any[];
  gender: string;
  identityDocuments: any[];
  images: any[];
  isDeceased?: any;
  lastAdjunctChangeDate?: any;
  modificationDate: Date;
  names: Name[];
  previousCountryLinks: any[];
  previousRoles: any[];
  provider: Provider;
  roles: any[];
  sourceDescription?: any;
  sourceUris: any[];
  sources: Source[];
  subCategory: string;
  updateCategory: string;
  updatedDates: UpdatedDates;
  weblinks: Weblink[];
}

export interface Country {
  code: string;
  name: string;
}

export interface Address {
  city: string;
  country: Country;
  postCode?: any;
  region?: any;
  street?: any;
}

export interface Associate {
  associateEntityType: string;
  category: string;
  creationDate: Date;
  entityType: string;
  modificationDate: Date;
  reversed?: any;
  targetCategories: string[];
  targetEntityId: string;
  targetExternalImportId: string;
  targetPrimaryName: string;
  type: string;
  updateCategory: string;
}

export interface Country2 {
  code: string;
  name: string;
}

export interface CountryLink {
  country: Country2;
  countryText: string;
  type: string;
}

export interface Detail {
  detailType: string;
  text: string;
  title: string;
}

export interface Event {
  address?: any;
  allegedAddresses: any[];
  day?: any;
  fullDate: string;
  month?: any;
  type: string;
  year: number;
}

export interface Name {
  fullName: string;
  givenName: string;
  languageCode?: any;
  lastName: string;
  originalScript: string;
  prefix?: any;
  suffix?: any;
  type: string;
}

export interface Provider {
  code: string;
  identifier: string;
  master: boolean;
  name: string;
}

export interface Category {
  description: string;
  identifier: string;
  name: string;
  providerSourceTypes: any[];
}

export interface Type {
  category: Category;
  identifier: string;
  name: string;
}

export interface Source {
  abbreviation: string;
  creationDate: Date;
  identifier: string;
  importIdentifier?: any;
  name: string;
  provider?: any;
  providerSourceStatus: string;
  regionOfAuthority?: any;
  subscriptionCategory: string;
  type: Type;
}

export interface UpdatedDates {
  ageUpdated?: any;
  aliasesUpdated?: any;
  alternativeSpellingUpdated?: any;
  asOfDateUpdated?: any;
  categoryUpdated?: any;
  citizenshipsUpdated?: any;
  companiesUpdated?: any;
  deceasedUpdated?: any;
  dobsUpdated?: any;
  eiUpdated?: any;
  enteredUpdated?: any;
  externalSourcesUpdated: Date;
  firstNameUpdated?: any;
  foreignAliasUpdated?: any;
  furtherInformationUpdated?: any;
  idNumbersUpdated?: any;
  keywordsUpdated?: any;
  lastNameUpdated?: any;
  linkedToUpdated?: any;
  locationsUpdated?: any;
  lowQualityAliasesUpdated?: any;
  passportsUpdated?: any;
  placeOfBirthUpdated?: any;
  positionUpdated?: any;
  ssnUpdated?: any;
  subCategoryUpdated?: any;
  titleUpdated?: any;
  updatecategoryUpdated: Date;
}

export interface Weblink {
  caption?: any;
  tags: string[];
  uri: string;
}