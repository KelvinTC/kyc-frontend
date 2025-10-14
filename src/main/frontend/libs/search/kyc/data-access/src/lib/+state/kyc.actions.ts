import { createAction, props } from '@ngrx/store';
import { KycEntity } from './kyc.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedKyc = createAction(
  '[Registry/Kyc] Get Paginated Kyc',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedKycSuccess = createAction(
  '[Registry/Kyc] Get Paginated Kyc Success',
  props<{ kyc: KycEntity[]; total: number; page: number }>()
);

export const getPaginatedKycFailure = createAction(
  '[Registry/Kyc] Get Paginated Kyc Failure',
  props<{ error: Error }>()
);

export const getAllKyc = createAction(
  '[Registry/Kyc] Get All Kyc'
);

export const getAllKycSuccess = createAction(
  '[Registry/Kyc] Get All Kyc Success',
  props<{ kyc: KycEntity[] }>()
);

export const getAllKycFailure = createAction(
  '[Registry/Kyc] Get All Kyc Failure',
  props<{ error: Error }>()
);


export const createKyc = createAction(
  '[Registry/Kyc] Create Kyc',
  props<{ kycDetails: KycEntity }>()
);

export const createKycSuccess = createAction(
  '[Registry/Kyc] Create Kyc Success',
  props<{ kycDetails: KycEntity }>()
);

export const createKycFailure = createAction(
  '[Registry/Kyc] Create Kyc Failure',
  props<{ error: Error }>()
);

export const updateKyc = createAction(
  '[Registry/Kyc] Update Kyc',
  props<{ kycId: string | number; kycDetails: KycEntity }>()
);

export const updateKycSuccess = createAction(
  '[Registry/Kyc] Update Kyc Success',
  props<{ kycDetails: KycEntity }>()
);

export const updateKycFailure = createAction(
  '[Registry/Kyc] Update Kyc Failure',
  props<{ error: Error }>()
);

export const getKycById = createAction(
  '[Registry/Kyc] Get Kyc By Id',
  props<{ kycId: string | number }>()
);

export const getKycByIdSuccess = createAction(
  '[Registry/Kyc] Get Kyc By Id Success',
  props<{ kycDetails: KycEntity }>()
);

export const getKycByIdFailure = createAction(
  '[Registry/Kyc] Get Kyc By Id Failure',
  props<{ error: Error }>()
);

