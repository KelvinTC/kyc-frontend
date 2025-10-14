import { FcbEntity } from './fcb.models';
import { fcbAdapter, FcbPartialState, initialState } from './fcb.reducer';
import * as FcbSelectors from './fcb.selectors';

describe('Fcb Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getFcbId = (it: FcbEntity) => it.id;
  const createFcbEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as FcbEntity);

  let state: FcbPartialState;

  beforeEach(() => {
    state = {
      fcb: fcbAdapter.setAll(
        [
          createFcbEntity('PRODUCT-AAA'),
          createFcbEntity('PRODUCT-BBB'),
          createFcbEntity('PRODUCT-CCC'),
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

  describe('Fcb Selectors', () => {
    it('getAllFcb() should return the list of Fcb', () => {
      const results = FcbSelectors.getAllFcb(state);
      const selId = getFcbId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = FcbSelectors.getSelected(state) as FcbEntity;
      const selId = getFcbId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getFcbLoaded() should return the current "loaded" status', () => {
      const result = FcbSelectors.getFcbLoaded(state);

      expect(result).toBe(true);
    });

    it('getFcbError() should return the current "error" state', () => {
      const result = FcbSelectors.getFcbError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
