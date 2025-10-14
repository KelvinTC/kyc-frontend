/* eslint-disable @typescript-eslint/no-empty-interface */
/**
 * Interface for the 'MediaCheck' data
 */
export interface MediaCheckEntity {
  facets: Facets;
  pageReferences: PageReferences;
  results: Result[];
  totalResultCount: number;
}

export interface MatchingEntity {
  articleCount: number;
  drilldownKey: string;
  facetLabel: string;
  matchStrength: number;
}

export interface Facets {
  matchingEntities: MatchingEntity[];
}

export interface Previous {
}

export interface PageReferences {
  current: string;
  first: string;
  last: string;
  next: string;
  previous: Previous;
}

export interface Description {
}

export interface Language {
}

export interface PublicationType {
}

export interface Sector {
}

export interface Status {
}

export interface Publication {
  code: string;
  countries: string[];
  description: Description;
  languages: Language[];
  name: string;
  publicationTypes: PublicationType[];
  regions: string[];
  sectors: Sector[];
  status: Status;
}

// export interface ArticleSummary {
//   articleFound: boolean;
//   articleId: string;
//   contentType: string;
//   countries: string[];
//   language: string;
//   phases: string[];
//   publication: Publication;
//   publicationDate: string;
//   snippet: string;
//   title: string;
//   topics: string[];
// }

export interface Result {
  articleSummary: ArticleSummary;
}


export interface ArticleContent {
  content: string;
  copyrightHolder: string;
  copyrightNotice: string;
}

// export interface Publication {
//   code: string;
//   countries: string[];
//   description?: any;
//   languages: any[];
//   name: string;
//   publicationTypes: any[];
//   regions: string[];
//   sectors: any[];
//   status?: any;
// }

export interface ArticleSummary {
  articleFound: boolean;
  articleId: string;
  author: string;
  contentType: string;
  countries: string[];
  language: string;
  phases: string[];
  publication: Publication;
  publicationDate: string;
  snippet: string;
  title: string;
  topics: string[];
  wordCount: number;
}

export interface Result {
  articleContent: ArticleContent;
  articleSummary: ArticleSummary;
}

export interface FullArticle {
  results: Result[];
}
