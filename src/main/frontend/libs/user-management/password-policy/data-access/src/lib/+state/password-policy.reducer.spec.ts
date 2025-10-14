import { Action } from '@ngrx/store';

import * as PasswordPolicyActions from './password-policy.actions';
import { PasswordPolicyEntity } from './password-policy.models';
import { State, initialState, reducer } from './password-policy.reducer';

describe('PasswordPolicy Reducer', () => {
  const createPasswordPolicyEntity = (
    id: string,
    name = ''
  ): PasswordPolicyEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid PasswordPolicy actions', () => {
    it('loadPasswordPolicySuccess should return the list of known PasswordPolicy', () => {
      const passwordPolicy = [
        createPasswordPolicyEntity('PRODUCT-AAA'),
        createPasswordPolicyEntity('PRODUCT-zzz'),
      ];
      const action = PasswordPolicyActions.loadPasswordPolicySuccess({
        passwordPolicy,
      });

      const result: State = reducer(initialState, action);

      expect(result.loaded).toBe(true);
      expect(result.ids.length).toBe(2);
    });
  });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });
});
