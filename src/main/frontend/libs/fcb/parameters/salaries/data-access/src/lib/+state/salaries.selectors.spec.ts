import { SalariesEntity } from './salaries.models';
import {
  salariesAdapter,
  SalariesPartialState,
  initialState,
} from './salaries.reducer';
import * as SalariesSelectors from './salaries.selectors';

describe('Salaries Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getSalariesId = (it: SalariesEntity) => it.id;
  const createSalariesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as SalariesEntity);

  let state: SalariesPartialState;

  beforeEach(() => {
    state = {
      salaries: salariesAdapter.setAll(
        [
          createSalariesEntity('PRODUCT-AAA'),
          createSalariesEntity('PRODUCT-BBB'),
          createSalariesEntity('PRODUCT-CCC'),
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

  describe('Salaries Selectors', () => {
    it('getAllSalaries() should return the list of Salaries', () => {
      const results = SalariesSelectors.getAllSalaries(state);
      const selId = getSalariesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = SalariesSelectors.getSelected(state) as SalariesEntity;
      const selId = getSalariesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSalariesLoaded() should return the current "loaded" status', () => {
      const result = SalariesSelectors.getSalariesLoaded(state);

      expect(result).toBe(true);
    });

    it('getSalariesError() should return the current "error" state', () => {
      const result = SalariesSelectors.getSalariesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
