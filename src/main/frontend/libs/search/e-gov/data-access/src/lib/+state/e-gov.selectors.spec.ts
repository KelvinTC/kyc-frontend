import { EGovEntity } from './e-gov.models';
import { eGovAdapter, EGovPartialState, initialState } from './e-gov.reducer';
import * as EGovSelectors from './e-gov.selectors';

describe('EGov Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getEGovId = (it: EGovEntity) => it.id;
  const createEGovEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as EGovEntity);

  let state: EGovPartialState;

  beforeEach(() => {
    state = {
      eGov: eGovAdapter.setAll(
        [
          createEGovEntity('PRODUCT-AAA'),
          createEGovEntity('PRODUCT-BBB'),
          createEGovEntity('PRODUCT-CCC'),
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

  describe('EGov Selectors', () => {
    it('getAllEGov() should return the list of EGov', () => {
      const results = EGovSelectors.getAllEGov(state);
      const selId = getEGovId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = EGovSelectors.getSelected(state) as EGovEntity;
      const selId = getEGovId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getEGovLoaded() should return the current "loaded" status', () => {
      const result = EGovSelectors.getEGovLoaded(state);

      expect(result).toBe(true);
    });

    it('getEGovError() should return the current "error" state', () => {
      const result = EGovSelectors.getEGovError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
