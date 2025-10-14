import { createAction, props } from '@ngrx/store';
import { EGovBatchesEntity, EGovEntity, EGovResponse } from './e-gov.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const getPaginatedEGov = createAction(
  '[EGov/API] Get Paginated E Gov',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedEGovSuccess = createAction(
  '[EGov/API] Get Paginated E Gov Success',
  props<{ eGov: EGovEntity[]; total: number; page: number }>()
);

export const getPaginatedEGovFailure = createAction(
  '[EGov/API] Get Paginated E Gov Failure',
  props<{ error: Error }>()
);

export const getPaginatedEGovBatches = createAction(
  '[EGov/API] Get Paginated E Gov Batches',
  props<{ state: ClrDatagridStateInterface }>()
);

export const getPaginatedEGovBatchesSuccess = createAction(
  '[EGov/API] Get Paginated E Gov Batches Success',
  props<{ eGov: EGovBatchesEntity[]; total: number; page: number }>()
);

export const getPaginatedEGovBatchesFailure = createAction(
  '[EGov/API] Get Paginated E Gov Batches Failure',
  props<{ error: Error }>()
);

export const getAllEGov = createAction(
  '[EGov/API] Get All E Gov'
);

export const getAllEGovSuccess = createAction(
  '[EGov/API] Get All E Gov Success',
  props<{ eGov: EGovEntity[] }>()
);

export const getAllEGovFailure = createAction(
  '[EGov/API] Get All E Gov Failure',
  props<{ error: Error }>()
);

export const createEGov = createAction(
  '[EGov/API] Create E Gov',
  props<{ eGovDetails: string }>()
);

export const createEGovuccess = createAction(
  '[EGov/API] Create E Gov Success',
  props<{ eGovDetails: EGovResponse }>()
);

export const createEGovFailure = createAction(
  '[EGov/API] Create E Gov Failure',
  props<{ error: Error }>()
);

export const createEGovCollection = createAction(
  '[EGov/API] Create E Gov Collection',
  props<{ eGovDetails: string[] }>()
);

export const createEGovCollectionSuccess = createAction(
  '[EGov/API] Create E Gov Collection Success',
  props<{ eGovDetails: EGovResponse }>()
);

export const createEGovCollectionFailure = createAction(
  '[EGov/API] Create E Gov Collection Failure',
  props<{ error: Error }>()
);

export const updateEGov = createAction(
  '[EGov/API] Update E Gov',
  props<{ eGovId: string | number; eGovDetails: EGovEntity }>()
);

export const updateEGovuccess = createAction(
  '[EGov/API] Update E Gov Success',
  props<{ eGovDetails: EGovEntity }>()
);

export const updateEGovFailure = createAction(
  '[EGov/API] Update E Gov Failure',
  props<{ error: Error }>()
);

export const getEGovById = createAction(
  '[EGov/API] Get E Gov By Id',
  props<{ eGovId: string | number }>()
);

export const getEGovByIdSuccess = createAction(
  '[EGov/API] Get E Gov By Id Success',
  props<{ eGovDetails: EGovEntity }>()
);

export const getEGovByIdFailure = createAction(
  '[EGov/API] Get E Gov By Id Failure',
  props<{ error: Error }>()
);

export const createEGovByFile = createAction(
  '[EGov/API] Create E Gov By File',
  (context: FormData) => ({ context })
);

export const createEGovByFileSuccess = createAction(
  '[EGov/API] Create E Gov By File Success',
  (eGovDetails: EGovResponse) => ({
    eGovDetails,
  })
);

export const createEGovByFileFailure = createAction(
  '[EGov/API] Create E Gov By File Failure',
  props<{ error: Error }>()
);
