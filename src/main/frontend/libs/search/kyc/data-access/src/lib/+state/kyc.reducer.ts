import { ClrLoadingState } from '@clr/angular';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as KycActions from './kyc.actions';
import { KycEntity } from './kyc.models';

export const KYC_FEATURE_KEY = 'kyc';

export interface State extends EntityState<KycEntity> {
  selectedId?: string | number;
  loaded?: boolean;
  loading: boolean;
  error?: Error | undefined;
  selectedKyc: KycEntity | null;
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
}

export interface KycPartialState {
  readonly [KYC_FEATURE_KEY]: State;
}

export const kycAdapter: EntityAdapter<KycEntity> =
  createEntityAdapter<KycEntity>();

export const initialState: State = kycAdapter.getInitialState({
  loaded: false,
  loading: false,
  error: undefined,
  selectedKyc: null,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0
});

const kycReducer = createReducer(
  initialState,
  on(
    KycActions.getPaginatedKyc,
    KycActions.getAllKyc,
    KycActions.getKycById,
    (state) => ({
      ...state,
      loading: true,
    })
  ),
  on(KycActions.getKycByIdSuccess, (state, { kycDetails }) => ({
    ...state,
    loading: false,
    loaded: true,
    selectedKyc: kycDetails,
  })),

  on(
    KycActions.getAllKycSuccess,
    (state, { kyc }) =>
      kycAdapter.setAll(kyc, {
        ...state,
        loading: false,
        loaded: true,
      })
  ),

  on(
    KycActions.getPaginatedKycSuccess,
    (state, { kyc, total, page }) =>
      kycAdapter.setAll(kyc, {
        ...state,
        loading: false,
        loaded: true,
        total: total,
        currentPage: page,
      })
  ),

  on(
    KycActions.getAllKycFailure,
    KycActions.getPaginatedKycFailure,
    KycActions.getKycByIdFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      loaded: false,
      error: error,
    })
  ),

  on(
    KycActions.createKyc,
    KycActions.updateKyc,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),

  on(
    KycActions.createKycSuccess,
    KycActions.updateKycSuccess,
    (state) => ({
      ...state,
      loaded: true,
      btnState: ClrLoadingState.SUCCESS,
    })
  ),

  on(
    KycActions.createKycFailure,
    KycActions.updateKycFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return kycReducer(state, action);
}
