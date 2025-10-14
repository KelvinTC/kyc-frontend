import { WorldCheckRelationshipsEntity } from './world-check-relationships.models';
import {
  worldCheckRelationshipsAdapter,
  WorldCheckRelationshipsPartialState,
  initialState,
} from './world-check-relationships.reducer';
import * as WorldCheckRelationshipsSelectors from './world-check-relationships.selectors';

describe('WorldCheckRelationships Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getWorldCheckRelationshipsId = (it: WorldCheckRelationshipsEntity) =>
    it.id;
  const createWorldCheckRelationshipsEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as WorldCheckRelationshipsEntity);

  let state: WorldCheckRelationshipsPartialState;

  beforeEach(() => {
    state = {
      worldCheckRelationships: worldCheckRelationshipsAdapter.setAll(
        [
          createWorldCheckRelationshipsEntity('PRODUCT-AAA'),
          createWorldCheckRelationshipsEntity('PRODUCT-BBB'),
          createWorldCheckRelationshipsEntity('PRODUCT-CCC'),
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

  describe('WorldCheckRelationships Selectors', () => {
    it('getAllWorldCheckRelationships() should return the list of WorldCheckRelationships', () => {
      const results =
        WorldCheckRelationshipsSelectors.getAllWorldCheckRelationships(state);
      const selId = getWorldCheckRelationshipsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = WorldCheckRelationshipsSelectors.getSelected(
        state
      ) as WorldCheckRelationshipsEntity;
      const selId = getWorldCheckRelationshipsId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getWorldCheckRelationshipsLoaded() should return the current "loaded" status', () => {
      const result =
        WorldCheckRelationshipsSelectors.getWorldCheckRelationshipsLoaded(
          state
        );

      expect(result).toBe(true);
    });

    it('getWorldCheckRelationshipsError() should return the current "error" state', () => {
      const result =
        WorldCheckRelationshipsSelectors.getWorldCheckRelationshipsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
