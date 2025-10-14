import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TENANTS_FEATURE_KEY, State, tenantsAdapter, TenantsPartialState } from './tenants.reducer';

// Lookup the 'Tenants' feature state managed by NgRx
export const getTenantsState =
  createFeatureSelector<TenantsPartialState, State>(TENANTS_FEATURE_KEY);

const { selectAll, selectEntities } = tenantsAdapter.getSelectors();

export const getTenantsLoaded = createSelector(
  getTenantsState,
  (state: State) => state.loaded
);

export const getTenantsError = createSelector(
  getTenantsState,
  (state: State) => state.error
);

export const getAllTenants = createSelector(getTenantsState, (state: State) =>
  selectAll(state)
);

export const getTenantsEntities = createSelector(
  getTenantsState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getTenantsState,
  (state: State) => state.selectedId
);

export const getSelected = (tenantId: string | number) =>
  createSelector(getTenantsEntities, (entities) => entities[tenantId]);

export const getSelectedTenant = createSelector(
  getTenantsState,
  (state: State) => state.selectedTenant
);

export const getTotalTenants = createSelector(
  getTenantsState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getTenantsState,
  (state: State) => state.currentPage
);

export const getTenantsLoadingState = createSelector(
  getTenantsState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getTenantsState,
  (state: State) => state.btnState
);