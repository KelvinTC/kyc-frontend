import { WorldCheckEntity } from './world-check.models';
import {
  worldCheckAdapter,
  WorldCheckPartialState,
  initialState,
} from './world-check.reducer';
import * as WorldCheckSelectors from './world-check.selectors';

describe('WorldCheck Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getWorldCheckId = (it: WorldCheckEntity) => it.id;
  const createWorldCheckEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as WorldCheckEntity);

  let state: WorldCheckPartialState;

  beforeEach(() => {
    state = {
      worldCheck: worldCheckAdapter.setAll(
        [
          createWorldCheckEntity('PRODUCT-AAA'),
          createWorldCheckEntity('PRODUCT-BBB'),
          createWorldCheckEntity('PRODUCT-CCC'),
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

  describe('WorldCheck Selectors', () => {
    it('getAllWorldCheck() should return the list of WorldCheck', () => {
      const results = WorldCheckSelectors.getAllWorldCheck(state);
      const selId = getWorldCheckId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = WorldCheckSelectors.getSelected(state) as WorldCheckEntity;
      const selId = getWorldCheckId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getWorldCheckLoaded() should return the current "loaded" status', () => {
      const result = WorldCheckSelectors.getWorldCheckLoaded(state);

      expect(result).toBe(true);
    });

    it('getWorldCheckError() should return the current "error" state', () => {
      const result = WorldCheckSelectors.getWorldCheckError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
