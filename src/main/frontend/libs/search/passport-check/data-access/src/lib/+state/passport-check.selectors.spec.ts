import { PassportCheckEntity } from './passport-check.models';
import {
  passportCheckAdapter,
  PassportCheckPartialState,
  initialState,
} from './passport-check.reducer';
import * as PassportCheckSelectors from './passport-check.selectors';

describe('PassportCheck Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getPassportCheckId = (it: PassportCheckEntity) => it.id;
  const createPassportCheckEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as PassportCheckEntity);

  let state: PassportCheckPartialState;

  beforeEach(() => {
    state = {
      passportCheck: passportCheckAdapter.setAll(
        [
          createPassportCheckEntity('PRODUCT-AAA'),
          createPassportCheckEntity('PRODUCT-BBB'),
          createPassportCheckEntity('PRODUCT-CCC'),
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

  describe('PassportCheck Selectors', () => {
    it('getAllPassportCheck() should return the list of PassportCheck', () => {
      const results = PassportCheckSelectors.getAllPassportCheck(state);
      const selId = getPassportCheckId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = PassportCheckSelectors.getSelected(
        state
      ) as PassportCheckEntity;
      const selId = getPassportCheckId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getPassportCheckLoaded() should return the current "loaded" status', () => {
      const result = PassportCheckSelectors.getPassportCheckLoaded(state);

      expect(result).toBe(true);
    });

    it('getPassportCheckError() should return the current "error" state', () => {
      const result = PassportCheckSelectors.getPassportCheckError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
