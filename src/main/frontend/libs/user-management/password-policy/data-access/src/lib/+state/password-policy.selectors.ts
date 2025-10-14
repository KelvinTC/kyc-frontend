import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  PASSWORDPOLICY_FEATURE_KEY,
  State,
  PasswordPolicyPartialState,
  passwordPolicyAdapter,
} from './password-policy.reducer';

export const getPasswordPolicyState = createFeatureSelector<
  PasswordPolicyPartialState,
  State
>(PASSWORDPOLICY_FEATURE_KEY);

const { selectAll, selectEntities } = passwordPolicyAdapter.getSelectors();

export const getPasswordPolicyLoaded = createSelector(
  getPasswordPolicyState,
  (state: State) => state.loaded
);

export const getPasswordPolicyError = createSelector(
  getPasswordPolicyState,
  (state: State) => state.error
);

export const getAllPasswordPolicy = createSelector(
  getPasswordPolicyState,
  (state: State) => selectAll(state)
);

export const getPasswordPolicyEntities = createSelector(
  getPasswordPolicyState,
  (state: State) => selectEntities(state)
);

export const getSelectedId = createSelector(
  getPasswordPolicyState,
  (state: State) => state.selectedId
);

export const getSelected = (passwordPolicyId: string | number) =>
  createSelector(
    getPasswordPolicyEntities,
    (entities) => entities[passwordPolicyId]
  );

export const getSelectedPasswordPolicy = createSelector(
  getPasswordPolicyState,
  (state: State) => state.selectedPasswordPolicy
);

export const getTotalPasswordPolicy = createSelector(
  getPasswordPolicyState,
  (state: State) => state.total
);

export const getCurrentPageState = createSelector(
  getPasswordPolicyState,
  (state: State) => state.currentPage
);

export const getPasswordPolicyLoadingState = createSelector(
  getPasswordPolicyState,
  (state: State) => state.loading
);

export const getBtnState = createSelector(
  getPasswordPolicyState,
  (state: State) => state.btnState
);
