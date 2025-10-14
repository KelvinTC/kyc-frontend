import { PropertyDensitiesEntity } from './property-densities.models';
import {
  propertyDensitiesAdapter,
  PropertyDensitiesPartialState,
  initialState,
} from './property-densities.reducer';
import * as PropertyDensitiesSelectors from './property-densities.selectors';

describe('PropertyDensities Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getPropertyDensitiesId = (it: PropertyDensitiesEntity) => it.id;
  const createPropertyDensitiesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as PropertyDensitiesEntity);

  let state: PropertyDensitiesPartialState;

  beforeEach(() => {
    state = {
      propertyDensities: propertyDensitiesAdapter.setAll(
        [
          createPropertyDensitiesEntity('PRODUCT-AAA'),
          createPropertyDensitiesEntity('PRODUCT-BBB'),
          createPropertyDensitiesEntity('PRODUCT-CCC'),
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

  describe('PropertyDensities Selectors', () => {
    it('getAllPropertyDensities() should return the list of PropertyDensities', () => {
      const results = PropertyDensitiesSelectors.getAllPropertyDensities(state);
      const selId = getPropertyDensitiesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = PropertyDensitiesSelectors.getSelected(
        state
      ) as PropertyDensitiesEntity;
      const selId = getPropertyDensitiesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getPropertyDensitiesLoaded() should return the current "loaded" status', () => {
      const result =
        PropertyDensitiesSelectors.getPropertyDensitiesLoaded(state);

      expect(result).toBe(true);
    });

    it('getPropertyDensitiesError() should return the current "error" state', () => {
      const result =
        PropertyDensitiesSelectors.getPropertyDensitiesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
