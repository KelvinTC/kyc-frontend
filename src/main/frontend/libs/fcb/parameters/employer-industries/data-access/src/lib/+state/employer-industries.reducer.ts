import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as EmployerIndustriesActions from './employer-industries.actions';
import { EmployerIndustriesEntity } from './employer-industries.models';

export const EMPLOYER_INDUSTRIES_FEATURE_KEY = 'employerIndustries';

export interface State extends EntityState<EmployerIndustriesEntity> {
  selectedId?: string | number; // which EmployerIndustries record has been selected
  loaded: boolean; // has the EmployerIndustries list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: EmployerIndustriesEntity;
}

export interface EmployerIndustriesPartialState {
  readonly [EMPLOYER_INDUSTRIES_FEATURE_KEY]: State;
}

export const employerIndustriesAdapter: EntityAdapter<EmployerIndustriesEntity> =
  createEntityAdapter<EmployerIndustriesEntity>(
    {selectId: (model: EmployerIndustriesEntity) => model.employerCode,}
  );

export const initialState: State = employerIndustriesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const employerIndustriesReducer = createReducer(
  initialState,
  on(EmployerIndustriesActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(
    EmployerIndustriesActions.loadEmployerIndustriesSuccess,
    (state, { entityDetails }) =>
      employerIndustriesAdapter.setAll(entityDetails, {
        ...state,
        loaded: true,
        loading: false,
      })
  ),
  on(
    EmployerIndustriesActions.loadEmployerIndustriesFailure,
    (state, { error }) => ({ ...state, error })
  ),
  on(
    EmployerIndustriesActions.createEntity,
    EmployerIndustriesActions.updateEntity,
    EmployerIndustriesActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    EmployerIndustriesActions.createEntitySuccess,
    EmployerIndustriesActions.updateEntitySuccess,
    EmployerIndustriesActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    EmployerIndustriesActions.createEntityFailure,
    EmployerIndustriesActions.updateEntityFailure,
    EmployerIndustriesActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return employerIndustriesReducer(state, action);
}
