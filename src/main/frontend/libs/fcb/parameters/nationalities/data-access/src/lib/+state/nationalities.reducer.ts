import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as NationalitiesActions from './nationalities.actions';
import { NationalitiesEntity } from './nationalities.models';

export const NATIONALITIES_FEATURE_KEY = 'nationalities';

export interface State extends EntityState<NationalitiesEntity> {
  selectedId?: string | number; // which Nationalities record has been selected
  loaded: boolean; // has the Nationalities list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: NationalitiesEntity;
}

export interface NationalitiesPartialState {
  readonly [NATIONALITIES_FEATURE_KEY]: State;
}

export const nationalitiesAdapter: EntityAdapter<NationalitiesEntity> =
  createEntityAdapter<NationalitiesEntity>(
    {selectId: (model: NationalitiesEntity) => model.code,}
  );

export const initialState: State = nationalitiesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const nationalitiesReducer = createReducer(
  initialState,
  on(NationalitiesActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(NationalitiesActions.loadNationalitiesSuccess, (state, { entityDetails }) =>
    nationalitiesAdapter.setAll(entityDetails, { ...state, loaded: true, loading: false })
  ),
  on(NationalitiesActions.loadNationalitiesFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(
    NationalitiesActions.createEntity,
    NationalitiesActions.updateEntity,
    NationalitiesActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    NationalitiesActions.createEntitySuccess,
    NationalitiesActions.updateEntitySuccess,
    NationalitiesActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    NationalitiesActions.createEntityFailure,
    NationalitiesActions.updateEntityFailure,
    NationalitiesActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return nationalitiesReducer(state, action);
}
