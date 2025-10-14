import { createAction, props } from '@ngrx/store';
import { AuditsEntity } from './audits.models';
import { ClrDatagridStateInterface } from '@clr/angular';

export const loadAudits = createAction(
  '[Audits] Load Audits',
  props<{ state: ClrDatagridStateInterface }>()
);

export const loadAuditsSuccess = createAction(
  '[Audits] Load Audits Success',
  props<{ audits: AuditsEntity[]; total: number; page: number }>()
);

export const loadAuditsFailure = createAction(
  '[Audits] Load Audits Failure',
  props<{ error: any }>()
);

export const loadAdminAudits = createAction(
  '[Audits] Load Admin Audits',
  props<{ tenantId: string | number, state: ClrDatagridStateInterface }>()
);

export const loadAdminAuditsSuccess = createAction(
  '[Audits] Load Admin Audits Success',
  props<{ audits: AuditsEntity[]; total: number; page: number}>()
);

export const loadAdminAuditsFailure = createAction(
  '[Audits] Load Admin Audits Failure',
  props<{ error: any }>()
);

