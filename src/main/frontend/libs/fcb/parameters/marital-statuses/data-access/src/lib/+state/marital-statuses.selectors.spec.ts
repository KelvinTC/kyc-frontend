import { MaritalStatusesEntity } from './marital-statuses.models';
import {
  maritalStatusesAdapter,
  MaritalStatusesPartialState,
  initialState,
} from './marital-statuses.reducer';
import * as MaritalStatusesSelectors from './marital-statuses.selectors';

describe('MaritalStatuses Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getMaritalStatusesId = (it: MaritalStatusesEntity) => it.id;
  const createMaritalStatusesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as MaritalStatusesEntity);

  let state: MaritalStatusesPartialState;

  beforeEach(() => {
    state = {
      maritalStatuses: maritalStatusesAdapter.setAll(
        [
          createMaritalStatusesEntity('PRODUCT-AAA'),
          createMaritalStatusesEntity('PRODUCT-BBB'),
          createMaritalStatusesEntity('PRODUCT-CCC'),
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

  describe('MaritalStatuses Selectors', () => {
    it('getAllMaritalStatuses() should return the list of MaritalStatuses', () => {
      const results = MaritalStatusesSelectors.getAllMaritalStatuses(state);
      const selId = getMaritalStatusesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = MaritalStatusesSelectors.getSelected(
        state
      ) as MaritalStatusesEntity;
      const selId = getMaritalStatusesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getMaritalStatusesLoaded() should return the current "loaded" status', () => {
      const result = MaritalStatusesSelectors.getMaritalStatusesLoaded(state);

      expect(result).toBe(true);
    });

    it('getMaritalStatusesError() should return the current "error" state', () => {
      const result = MaritalStatusesSelectors.getMaritalStatusesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
