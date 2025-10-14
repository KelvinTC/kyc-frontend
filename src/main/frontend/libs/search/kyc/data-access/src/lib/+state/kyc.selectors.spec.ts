import { KycEntity } from './kyc.models';
import { kycAdapter, KycPartialState, initialState } from './kyc.reducer';
import * as KycSelectors from './kyc.selectors';

describe('Kyc Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getKycId = (it: KycEntity) => it.id;
  const createKycEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as KycEntity);

  let state: KycPartialState;

  beforeEach(() => {
    state = {
      kyc: kycAdapter.setAll(
        [
          createKycEntity('PRODUCT-AAA'),
          createKycEntity('PRODUCT-BBB'),
          createKycEntity('PRODUCT-CCC'),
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

  describe('Kyc Selectors', () => {
    it('getAllKyc() should return the list of Kyc', () => {
      const results = KycSelectors.getAllKyc(state);
      const selId = getKycId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = KycSelectors.getSelected(state) as KycEntity;
      const selId = getKycId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getKycLoaded() should return the current "loaded" status', () => {
      const result = KycSelectors.getKycLoaded(state);

      expect(result).toBe(true);
    });

    it('getKycError() should return the current "error" state', () => {
      const result = KycSelectors.getKycError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
