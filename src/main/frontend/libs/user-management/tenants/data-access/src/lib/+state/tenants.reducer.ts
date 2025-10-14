import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as TenantsActions from './tenants.actions';
import { TenantsEntity } from './tenants.models';

export const TENANTS_FEATURE_KEY = 'tenants';

export interface State extends EntityState<TenantsEntity> {
  selectedId?: string | number;
  loaded: boolean;
  loading: boolean;
  error?: Error | undefined;
  total: number;
  btnState: ClrLoadingState;
  selectedTenant: TenantsEntity | null;
  currentPage: number;
}

export interface TenantsPartialState {
  readonly [TENANTS_FEATURE_KEY]: State;
}

export const tenantsAdapter: EntityAdapter<TenantsEntity> =
  createEntityAdapter<TenantsEntity>({
    selectId: (entity) => entity.branchCode,
  });

export const initialState: State = tenantsAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  selectedTenant: null,
  currentPage: 0,
});

const tenantsReducer = createReducer(
  initialState,
  on(
    TenantsActions.getPaginatedTenants,
    TenantsActions.getPaginatedTenantRecordHistory,
    TenantsActions.getAllTenants,
    (state) => ({
      ...state,
      loading: true,
      loaded: false,
      error: undefined,
    })
  ),

  on(
    TenantsActions.createTenant,
    TenantsActions.deleteTenant,
    TenantsActions.updateTenant,
    TenantsActions.activateTenant,
    TenantsActions.deactivateTenant,
    (state) => ({
      ...state,
      error: undefined,
      loading: true,
      loaded: false,
      btnState: ClrLoadingState.LOADING
    })
  ),

  on(
    TenantsActions.getPaginatedTenantsSuccess,
    TenantsActions.getPaginatedTenantRecordHistorySuccess,
    (state, { tenants, total, page }) =>
      tenantsAdapter.setAll(tenants, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),
  on(
    TenantsActions.getAllTenantsSuccess,
    (state, { tenants }) =>
      tenantsAdapter.setAll(tenants, {
        ...state,
        loading: false,
        loaded: true,
      })
  ),
  on(
    TenantsActions.createTenantSuccess,
    TenantsActions.deleteTenantSuccess,
    TenantsActions.updateTenantSuccess,
    TenantsActions.activateTenantSuccess,
    TenantsActions.deactivateTenantSuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      loading: false,
    })
  ),
  on(
    TenantsActions.getPaginatedTenantsFailure,
    TenantsActions.getPaginatedTenantRecordHistoryFailure,
    (state) =>
      tenantsAdapter.setAll([], {
        ...state,
        loading: false,
        loaded: false,
      })
  ),
  on(
    TenantsActions.getAllTenantsFailure,
    TenantsActions.createTenantFailure,
    TenantsActions.deleteTenantFailure,
    TenantsActions.updateTenantFailure,
    TenantsActions.activateTenantFailure,
    TenantsActions.deactivateTenantFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      loaded: false,
      error: error,
      btnState: ClrLoadingState.ERROR
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return tenantsReducer(state, action);
}
