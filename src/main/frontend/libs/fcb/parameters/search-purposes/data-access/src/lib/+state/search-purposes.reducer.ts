import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as SearchPurposesActions from './search-purposes.actions';
import { SearchPurposesEntity } from './search-purposes.models';

export const SEARCH_PURPOSES_FEATURE_KEY = 'searchPurposes';

export interface State extends EntityState<SearchPurposesEntity> {
  selectedId?: string | number; // which SearchPurposes record has been selected
  loaded: boolean; // has the SearchPurposes list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: SearchPurposesEntity;
}

export interface SearchPurposesPartialState {
  readonly [SEARCH_PURPOSES_FEATURE_KEY]: State;
}

export const searchPurposesAdapter: EntityAdapter<SearchPurposesEntity> =
  createEntityAdapter<SearchPurposesEntity>(
    {selectId: (model: SearchPurposesEntity) => model.code,}
  );

export const initialState: State = searchPurposesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const searchPurposesReducer = createReducer(
  initialState,
  on(SearchPurposesActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(SearchPurposesActions.loadSearchPurposesSuccess, (state, { entityDetails }) =>
    searchPurposesAdapter.setAll(entityDetails, { ...state, loaded: true, loading: false })
  ),
  on(SearchPurposesActions.loadSearchPurposesFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(
    SearchPurposesActions.createEntity,
    SearchPurposesActions.updateEntity,
    SearchPurposesActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    SearchPurposesActions.createEntitySuccess,
    SearchPurposesActions.updateEntitySuccess,
    SearchPurposesActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    SearchPurposesActions.createEntityFailure,
    SearchPurposesActions.updateEntityFailure,
    SearchPurposesActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return searchPurposesReducer(state, action);
}
