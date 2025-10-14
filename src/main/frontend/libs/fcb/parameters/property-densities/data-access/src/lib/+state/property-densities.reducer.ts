import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as PropertyDensitiesActions from './property-densities.actions';
import { PropertyDensitiesEntity } from './property-densities.models';

export const PROPERTY_DENSITIES_FEATURE_KEY = 'propertyDensities';

export interface State extends EntityState<PropertyDensitiesEntity> {
  selectedId?: string | number; // which PropertyDensities record has been selected
  loaded: boolean; // has the PropertyDensities list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: PropertyDensitiesEntity;
}

export interface PropertyDensitiesPartialState {
  readonly [PROPERTY_DENSITIES_FEATURE_KEY]: State;
}

export const propertyDensitiesAdapter: EntityAdapter<PropertyDensitiesEntity> =
  createEntityAdapter<PropertyDensitiesEntity>(
    {selectId: (model: PropertyDensitiesEntity) => model.code,}
  );

export const initialState: State = propertyDensitiesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const propertyDensitiesReducer = createReducer(
  initialState,
  on(PropertyDensitiesActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(PropertyDensitiesActions.loadPropertyDensitiesSuccess, (state, { entityDetails }) =>
    propertyDensitiesAdapter.setAll(entityDetails, { ...state, loaded: true, loading: false })
  ),
  on(PropertyDensitiesActions.loadPropertyDensitiesFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(
    PropertyDensitiesActions.createEntity,
    PropertyDensitiesActions.updateEntity,
    PropertyDensitiesActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    PropertyDensitiesActions.createEntitySuccess,
    PropertyDensitiesActions.updateEntitySuccess,
    PropertyDensitiesActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    PropertyDensitiesActions.createEntityFailure,
    PropertyDensitiesActions.updateEntityFailure,
    PropertyDensitiesActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return propertyDensitiesReducer(state, action);
}
