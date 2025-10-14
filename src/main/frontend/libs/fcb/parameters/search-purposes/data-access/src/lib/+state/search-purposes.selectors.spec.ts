import { SearchPurposesEntity } from './search-purposes.models';
import {
  searchPurposesAdapter,
  SearchPurposesPartialState,
  initialState,
} from './search-purposes.reducer';
import * as SearchPurposesSelectors from './search-purposes.selectors';

describe('SearchPurposes Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getSearchPurposesId = (it: SearchPurposesEntity) => it.id;
  const createSearchPurposesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as SearchPurposesEntity);

  let state: SearchPurposesPartialState;

  beforeEach(() => {
    state = {
      searchPurposes: searchPurposesAdapter.setAll(
        [
          createSearchPurposesEntity('PRODUCT-AAA'),
          createSearchPurposesEntity('PRODUCT-BBB'),
          createSearchPurposesEntity('PRODUCT-CCC'),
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

  describe('SearchPurposes Selectors', () => {
    it('getAllSearchPurposes() should return the list of SearchPurposes', () => {
      const results = SearchPurposesSelectors.getAllSearchPurposes(state);
      const selId = getSearchPurposesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = SearchPurposesSelectors.getSelected(
        state
      ) as SearchPurposesEntity;
      const selId = getSearchPurposesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSearchPurposesLoaded() should return the current "loaded" status', () => {
      const result = SearchPurposesSelectors.getSearchPurposesLoaded(state);

      expect(result).toBe(true);
    });

    it('getSearchPurposesError() should return the current "error" state', () => {
      const result = SearchPurposesSelectors.getSearchPurposesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
