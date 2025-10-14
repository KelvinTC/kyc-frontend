import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as SalariesActions from './salaries.actions';
import { SalariesEntity } from './salaries.models';

export const SALARIES_FEATURE_KEY = 'salaries';

export interface State extends EntityState<SalariesEntity> {
  selectedId?: string | number; // which Salaries record has been selected
  loaded: boolean; // has the Salaries list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: SalariesEntity;
}

export interface SalariesPartialState {
  readonly [SALARIES_FEATURE_KEY]: State;
}

export const salariesAdapter: EntityAdapter<SalariesEntity> =
  createEntityAdapter<SalariesEntity>(
    {selectId: (model: SalariesEntity) => model.code,}
  );

export const initialState: State = salariesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const salariesReducer = createReducer(
  initialState,
  on(SalariesActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(SalariesActions.loadSalariesSuccess, (state, { entityDetails }) =>
    salariesAdapter.setAll(entityDetails, { ...state, loaded: true, loading: false })
  ),
  on(SalariesActions.loadSalariesFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(
    SalariesActions.createEntity,
    SalariesActions.updateEntity,
    SalariesActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    SalariesActions.createEntitySuccess,
    SalariesActions.updateEntitySuccess,
    SalariesActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    SalariesActions.createEntityFailure,
    SalariesActions.updateEntityFailure,
    SalariesActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return salariesReducer(state, action);
}
