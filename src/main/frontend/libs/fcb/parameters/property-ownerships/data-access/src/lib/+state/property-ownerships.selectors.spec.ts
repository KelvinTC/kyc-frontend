import { PropertyOwnershipsEntity } from './property-ownerships.models';
import {
  propertyOwnershipsAdapter,
  PropertyOwnershipsPartialState,
  initialState,
} from './property-ownerships.reducer';
import * as PropertyOwnershipsSelectors from './property-ownerships.selectors';

describe('PropertyOwnerships Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getPropertyOwnershipsId = (it: PropertyOwnershipsEntity) => it.id;
  const createPropertyOwnershipsEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as PropertyOwnershipsEntity);

  let state: PropertyOwnershipsPartialState;

  beforeEach(() => {
    state = {
      propertyOwnerships: propertyOwnershipsAdapter.setAll(
        [
          createPropertyOwnershipsEntity('PRODUCT-AAA'),
          createPropertyOwnershipsEntity('PRODUCT-BBB'),
          createPropertyOwnershipsEntity('PRODUCT-CCC'),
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

  describe('PropertyOwnerships Selectors', () => {
    it('getAllPropertyOwnerships() should return the list of PropertyOwnerships', () => {
      const results =
        PropertyOwnershipsSelectors.getAllPropertyOwnerships(state);
      const selId = getPropertyOwnershipsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = PropertyOwnershipsSelectors.getSelected(
        state
      ) as PropertyOwnershipsEntity;
      const selId = getPropertyOwnershipsId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getPropertyOwnershipsLoaded() should return the current "loaded" status', () => {
      const result =
        PropertyOwnershipsSelectors.getPropertyOwnershipsLoaded(state);

      expect(result).toBe(true);
    });

    it('getPropertyOwnershipsError() should return the current "error" state', () => {
      const result =
        PropertyOwnershipsSelectors.getPropertyOwnershipsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
