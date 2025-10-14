import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as MaritalStatusesActions from './marital-statuses.actions';
import { MaritalStatusesEntity } from './marital-statuses.models';

export const MARITAL_STATUSES_FEATURE_KEY = 'maritalStatuses';

export interface State extends EntityState<MaritalStatusesEntity> {
  selectedId?: string | number; // which MaritalStatuses record has been selected
  loaded: boolean; // has the MaritalStatuses list been loaded
  error?: string | null; // last known error (if any)
}

export interface MaritalStatusesPartialState {
  readonly [MARITAL_STATUSES_FEATURE_KEY]: State;
}

export const maritalStatusesAdapter: EntityAdapter<MaritalStatusesEntity> =
  createEntityAdapter<MaritalStatusesEntity>();

export const initialState: State = maritalStatusesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
});

const maritalStatusesReducer = createReducer(
  initialState,
  on(MaritalStatusesActions.init, (state) => ({
    ...state,
    loaded: false,
    error: null,
  })),
  on(
    MaritalStatusesActions.loadMaritalStatusesSuccess,
    (state, { maritalStatuses }) =>
      maritalStatusesAdapter.setAll(maritalStatuses, { ...state, loaded: true })
  ),
  on(MaritalStatusesActions.loadMaritalStatusesFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);

export function reducer(state: State | undefined, action: Action) {
  return maritalStatusesReducer(state, action);
}
