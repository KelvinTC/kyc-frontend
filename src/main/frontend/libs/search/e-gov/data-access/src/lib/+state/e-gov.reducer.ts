import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as EGovActions from './e-gov.actions';
import { EGovBatchesEntity, EGovEntity } from './e-gov.models';
import { getSelectedEGov } from './e-gov.selectors';

export const E_GOV_FEATURE_KEY = 'eGov';

export interface State extends EntityState<EGovEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | undefined;
  selectedEGov: EGovEntity | null;
  eGovBatches: EGovBatchesEntity[] ;
  selectedBatch: EGovBatchesEntity | null;
  total: number;
  totalBatches: number;
  btnState: ClrLoadingState;
  currentPage: number;
  currentBatchesPage: number;
}

export interface EGovPartialState {
  readonly [E_GOV_FEATURE_KEY]: State;
}

export const eGovAdapter: EntityAdapter<EGovEntity> =
  createEntityAdapter<EGovEntity>();

export const initialState: State = eGovAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedEGov: null,
  eGovBatches: null,
  selectedBatch: null,
  total: 0,
  totalBatches: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  currentBatchesPage: 0
});

const eGovReducer = createReducer(
  initialState,
  on(
    EGovActions.getPaginatedEGov,
    EGovActions.getAllEGov,
    EGovActions.getEGovById,
    EGovActions.getPaginatedEGovBatches,
    (state) => ({
      ...state,
      loading: true,
      loaded: false
    })
  ),
  on(EGovActions.getEGovByIdSuccess, (state, { eGovDetails }) => ({
    ...state,
    loading: false,
    loaded: true,
    selectedE: eGovDetails,
  })),

  on(
    EGovActions.getAllEGovSuccess,
    (state, { eGov }) =>
      eGovAdapter.setAll(eGov, {
        ...state,
        loading: false,
        loaded: true,
        total: eGov.length
      })
  ),

  on(
    EGovActions.getPaginatedEGovBatchesSuccess,
    (state, { eGov, total, page }) =>
      ( {
        ...state,
        loading: false,
        loaded: true,
        eGovBatches: eGov,
        totalBatches: total,
        currentBatchesPage: page,
      })
  ),

  on(
    EGovActions.getPaginatedEGovSuccess,
    (state, { eGov, total, page }) =>
      eGovAdapter.setAll(eGov, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),

  on(
    EGovActions.getAllEGovFailure,
    EGovActions.getPaginatedEGovFailure,
    EGovActions.getEGovByIdFailure,
    EGovActions.getPaginatedEGovBatchesFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      loaded: false,
      error: error,
    })
  ),

  on(
    EGovActions.createEGov,
    EGovActions.createEGovCollection,
    EGovActions.updateEGov,
    EGovActions.createEGovByFile,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),

  on(
    EGovActions.createEGovuccess,
    EGovActions.createEGovCollectionSuccess,
    EGovActions.createEGovByFileSuccess,
    EGovActions.updateEGovuccess,
    (state) => ({
      ...state,
      loaded: true,
      btnState: ClrLoadingState.SUCCESS,
    })
  ),

  on(
    EGovActions.createEGovFailure,
    EGovActions.createEGovCollectionFailure,
    EGovActions.createEGovByFileFailure,
    EGovActions.updateEGovFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return eGovReducer(state, action);
}


