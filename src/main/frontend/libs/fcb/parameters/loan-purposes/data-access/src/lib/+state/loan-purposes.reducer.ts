import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as LoanPurposesActions from './loan-purposes.actions';
import { LoanPurposesEntity } from './loan-purposes.models';

export const LOAN_PURPOSES_FEATURE_KEY = 'loanPurposes';

export interface State extends EntityState<LoanPurposesEntity> {
  selectedId?: string | number; // which LoanPurposes record has been selected
  loaded: boolean; // has the LoanPurposes list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: LoanPurposesEntity;
}

export interface LoanPurposesPartialState {
  readonly [LOAN_PURPOSES_FEATURE_KEY]: State;
}

export const loanPurposesAdapter: EntityAdapter<LoanPurposesEntity> =
  createEntityAdapter<LoanPurposesEntity>(
    {selectId: (model: LoanPurposesEntity) => model.code,}
  );

export const initialState: State = loanPurposesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const loanPurposesReducer = createReducer(
  initialState,
  on(LoanPurposesActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(LoanPurposesActions.loadLoanPurposesSuccess, (state, { entityDetails }) =>
    loanPurposesAdapter.setAll(entityDetails, { ...state, loaded: true, loading: false })
  ),
  on(LoanPurposesActions.loadLoanPurposesFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(
    LoanPurposesActions.createEntity,
    LoanPurposesActions.updateEntity,
    LoanPurposesActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    LoanPurposesActions.createEntitySuccess,
    LoanPurposesActions.updateEntitySuccess,
    LoanPurposesActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    LoanPurposesActions.createEntityFailure,
    LoanPurposesActions.updateEntityFailure,
    LoanPurposesActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return loanPurposesReducer(state, action);
}
