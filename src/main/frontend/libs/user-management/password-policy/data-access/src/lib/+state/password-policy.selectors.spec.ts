import { PasswordPolicyEntity } from './password-policy.models';
import {
  passwordPolicyAdapter,
  PasswordPolicyPartialState,
  initialState,
} from './password-policy.reducer';
import * as PasswordPolicySelectors from './password-policy.selectors';

describe('PasswordPolicy Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getPasswordPolicyId = (it: PasswordPolicyEntity) => it.id;
  const createPasswordPolicyEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as PasswordPolicyEntity);

  let state: PasswordPolicyPartialState;

  beforeEach(() => {
    state = {
      passwordPolicy: passwordPolicyAdapter.setAll(
        [
          createPasswordPolicyEntity('PRODUCT-AAA'),
          createPasswordPolicyEntity('PRODUCT-BBB'),
          createPasswordPolicyEntity('PRODUCT-CCC'),
        ],
        {
          ...initialState,
          selectedId: 'PRODUCT-BBB',
          error: ERROR_MSG,
          loaded: true,
        }
      ),
    };
  });

  describe('PasswordPolicy Selectors', () => {
    it('getAllPasswordPolicy() should return the list of PasswordPolicy', () => {
      const results = PasswordPolicySelectors.getAllPasswordPolicy(state);
      const selId = getPasswordPolicyId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = PasswordPolicySelectors.getSelected(
        state
      ) as PasswordPolicyEntity;
      const selId = getPasswordPolicyId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getPasswordPolicyLoaded() should return the current "loaded" status', () => {
      const result = PasswordPolicySelectors.getPasswordPolicyLoaded(state);

      expect(result).toBe(true);
    });

    it('getPasswordPolicyError() should return the current "error" state', () => {
      const result = PasswordPolicySelectors.getPasswordPolicyError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
