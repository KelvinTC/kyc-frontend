import { ClrDatagridStateInterface } from '@clr/angular';
import { createAction, props } from '@ngrx/store';
import { PassportCheckEntity } from './passport-check.models';


export const getPaginatedPassportCheck = createAction(
  '[PassportCheck/API] Get Paginated Passport Check',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedPassportCheckSuccess = createAction(
  '[PassportCheck/API] Get Paginated Passport Check Success',
  props<{ passportCheck: PassportCheckEntity[]; total: number; page: number }>()
);

export const getPaginatedPassportCheckFailure = createAction(
  '[PassportCheck/API] Get Paginated Passport Check Failure',
  props<{ error: Error }>()
);

export const getAllPassportCheck = createAction(
  '[PassportCheck/API] Get All Passport Check'
);

export const getAllPassportCheckSuccess = createAction(
  '[PassportCheck/API] Get All Passport Check Success',
  props<{ passportCheck: PassportCheckEntity[] }>()
);

export const getAllPassportCheckFailure = createAction(
  '[PassportCheck/API] Get All Passport Check Failure',
  props<{ error: Error }>()
);

export const createPassportCheck = createAction(
  '[PassportCheck/API] Create Passport Check',
  props<{ passportCheckDetails: PassportCheckEntity }>()
);

export const createPassportCheckuccess = createAction(
  '[PassportCheck/API] Create Passport Check Success',
  props<{ passportCheckDetails: PassportCheckEntity }>()
);

export const createPassportCheckFailure = createAction(
  '[PassportCheck/API] Create Passport Check Failure',
  props<{ error: Error }>()
);

export const validatePassport = createAction(
  '[PassportCheck/API] Validate Passport',
  props<{ passportCheckId: string | number, valid: boolean }>()
);

export const validatePassportSuccess = createAction(
  '[PassportCheck/API] Validate Passport Success',
  props<{ passportCheckDetails: PassportCheckEntity }>()
);

export const validatePassportFailure = createAction(
  '[PassportCheck/API] Validate Passport Failure',
  props<{ error: Error }>()
);