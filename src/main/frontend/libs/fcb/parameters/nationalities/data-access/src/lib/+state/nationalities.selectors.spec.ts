import { NationalitiesEntity } from './nationalities.models';
import {
  nationalitiesAdapter,
  NationalitiesPartialState,
  initialState,
} from './nationalities.reducer';
import * as NationalitiesSelectors from './nationalities.selectors';

describe('Nationalities Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getNationalitiesId = (it: NationalitiesEntity) => it.id;
  const createNationalitiesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as NationalitiesEntity);

  let state: NationalitiesPartialState;

  beforeEach(() => {
    state = {
      nationalities: nationalitiesAdapter.setAll(
        [
          createNationalitiesEntity('PRODUCT-AAA'),
          createNationalitiesEntity('PRODUCT-BBB'),
          createNationalitiesEntity('PRODUCT-CCC'),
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

  describe('Nationalities Selectors', () => {
    it('getAllNationalities() should return the list of Nationalities', () => {
      const results = NationalitiesSelectors.getAllNationalities(state);
      const selId = getNationalitiesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = NationalitiesSelectors.getSelected(
        state
      ) as NationalitiesEntity;
      const selId = getNationalitiesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getNationalitiesLoaded() should return the current "loaded" status', () => {
      const result = NationalitiesSelectors.getNationalitiesLoaded(state);

      expect(result).toBe(true);
    });

    it('getNationalitiesError() should return the current "error" state', () => {
      const result = NationalitiesSelectors.getNationalitiesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
