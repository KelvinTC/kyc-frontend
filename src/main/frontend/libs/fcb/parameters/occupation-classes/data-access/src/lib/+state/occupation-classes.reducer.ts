import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';
import { ClrLoadingState } from '@clr/angular';

import * as OccupationClassesActions from './occupation-classes.actions';
import { OccupationClassesEntity } from './occupation-classes.models';

export const OCCUPATION_CLASSES_FEATURE_KEY = 'occupationClasses';

export interface State extends EntityState<OccupationClassesEntity> {
  selectedId?: string | number; // which OccupationClasses record has been selected
  loaded: boolean; // has the OccupationClasses list been loaded
  error?: string | null; // last known error (if any)
  total: number;
  btnState: ClrLoadingState;
  currentPage: number;
  loading: boolean;
  selectedEntity: OccupationClassesEntity;
}

export interface OccupationClassesPartialState {
  readonly [OCCUPATION_CLASSES_FEATURE_KEY]: State;
}

export const occupationClassesAdapter: EntityAdapter<OccupationClassesEntity> =
  createEntityAdapter<OccupationClassesEntity>(
    {selectId: (model: OccupationClassesEntity) => model.code,}
  );

export const initialState: State = occupationClassesAdapter.getInitialState({
  // set initial required properties
  loaded: false,
  total: 0,
  btnState: ClrLoadingState.DEFAULT,
  currentPage: 0,
  loading: false,
  selectedEntity: null,
});

const occupationClassesReducer = createReducer(
  initialState,
  on(OccupationClassesActions.init, (state) => ({
    ...state,
    loaded: false,
    loading: true,
    error: null,
  })),
  on(OccupationClassesActions.loadOccupationClassesSuccess, (state, { entityDetails }) =>
    occupationClassesAdapter.setAll(entityDetails, { ...state, loaded: true, loading: false })
  ),
  on(OccupationClassesActions.loadOccupationClassesFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(
    OccupationClassesActions.createEntity,
    OccupationClassesActions.updateEntity,
    OccupationClassesActions.deleteEntity,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.LOADING,
      loaded: false,
      error: undefined,
    })
  ),
  on(
    OccupationClassesActions.createEntitySuccess,
    OccupationClassesActions.updateEntitySuccess,
    OccupationClassesActions.deleteEntitySuccess,
    (state) => ({
      ...state,
      btnState: ClrLoadingState.SUCCESS,
      loaded: true,
      error: undefined,
    })
  ),
  on(
    OccupationClassesActions.createEntityFailure,
    OccupationClassesActions.updateEntityFailure,
    OccupationClassesActions.deleteEntityFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      loaded: false,
      btnState: ClrLoadingState.ERROR,
    })
  )
);

export function reducer(state: State | undefined, action: Action) {
  return occupationClassesReducer(state, action);
}
