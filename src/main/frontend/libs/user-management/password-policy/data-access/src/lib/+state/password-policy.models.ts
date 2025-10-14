/**
 * Interface for the 'PasswordPolicy' data
 */
export interface PasswordPolicyEntity {
  createdBy: string;
  createdDate: string;
  expiryPeriodInDays: number;
  lastModifiedBy: string;
  lastModifiedDate: string;
  minimumLength: number;
  shouldExcludeAmbiguousCharacters: boolean;
  shouldIncludeLowercaseCharacters: boolean;
  shouldIncludeNumber: boolean;
  shouldIncludeSymbols: boolean;
  shouldIncludeUppercaseCharacters: boolean;
  tenantId: string;
  version: number;
}
