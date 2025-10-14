import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as PropertyOwnershipsActions from './property-ownerships.actions';
import { PropertyOwnershipsEntity } from './property-ownerships.models';

export const PROPERTY_OWNERSHIPS_FEATURE_KEY = 'propertyOwnerships';

export interface State extends EntityState<PropertyOwnershipsEntity> {
  selectedId?: string | number; // which PropertyOwnerships record has been selected
  loaded: boolean; // has the PropertyOwnerships list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: PropertyOwnershipsEntity;
}

export interface PropertyOwnershipsPartialState {
  readonly [PROPERTY_OWNERSHIPS_FEATURE_KEY]: State;
}

export const propertyOwnershipsAdapter: EntityAdapter<PropertyOwnershipsEntity> =
  createEntityAdapter<PropertyOwnershipsEntity>(
    {selectId: (model: PropertyOwnershipsEntity) => model.code,}
  );

export const initialState: State = propertyOwnershipsAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const propertyOwnershipsReducer = createReducer(
  initialState,
  on(PropertyOwnershipsActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(PropertyOwnershipsActions.loadPropertyOwnershipsSuccess, (state, { entityDetails }) =>
    propertyOwnershipsAdapter.setAll(entityDetails, { ...state, loaded: true, loading: false })
  ),
  on(PropertyOwnershipsActions.loadPropertyOwnershipsFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(
    PropertyOwnershipsActions.createEntity,
    PropertyOwnershipsActions.updateEntity,
    PropertyOwnershipsActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    PropertyOwnershipsActions.createEntitySuccess,
    PropertyOwnershipsActions.updateEntitySuccess,
    PropertyOwnershipsActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    PropertyOwnershipsActions.createEntityFailure,
    PropertyOwnershipsActions.updateEntityFailure,
    PropertyOwnershipsActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return propertyOwnershipsReducer(state, action);
}
