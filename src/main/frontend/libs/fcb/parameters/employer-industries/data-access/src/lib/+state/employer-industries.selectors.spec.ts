import { EmployerIndustriesEntity } from './employer-industries.models';
import {
  employerIndustriesAdapter,
  EmployerIndustriesPartialState,
  initialState,
} from './employer-industries.reducer';
import * as EmployerIndustriesSelectors from './employer-industries.selectors';

describe('EmployerIndustries Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getEmployerIndustriesId = (it: EmployerIndustriesEntity) => it.id;
  const createEmployerIndustriesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as EmployerIndustriesEntity);

  let state: EmployerIndustriesPartialState;

  beforeEach(() => {
    state = {
      employerIndustries: employerIndustriesAdapter.setAll(
        [
          createEmployerIndustriesEntity('PRODUCT-AAA'),
          createEmployerIndustriesEntity('PRODUCT-BBB'),
          createEmployerIndustriesEntity('PRODUCT-CCC'),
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

  describe('EmployerIndustries Selectors', () => {
    it('getAllEmployerIndustries() should return the list of EmployerIndustries', () => {
      const results =
        EmployerIndustriesSelectors.getAllEmployerIndustries(state);
      const selId = getEmployerIndustriesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = EmployerIndustriesSelectors.getSelected(
        state
      ) as EmployerIndustriesEntity;
      const selId = getEmployerIndustriesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getEmployerIndustriesLoaded() should return the current "loaded" status', () => {
      const result =
        EmployerIndustriesSelectors.getEmployerIndustriesLoaded(state);

      expect(result).toBe(true);
    });

    it('getEmployerIndustriesError() should return the current "error" state', () => {
      const result =
        EmployerIndustriesSelectors.getEmployerIndustriesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
