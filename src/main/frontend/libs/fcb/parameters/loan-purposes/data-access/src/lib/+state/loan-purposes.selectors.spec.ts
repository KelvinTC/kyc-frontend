import { LoanPurposesEntity } from './loan-purposes.models';
import {
  loanPurposesAdapter,
  LoanPurposesPartialState,
  initialState,
} from './loan-purposes.reducer';
import * as LoanPurposesSelectors from './loan-purposes.selectors';

describe('LoanPurposes Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getLoanPurposesId = (it: LoanPurposesEntity) => it.id;
  const createLoanPurposesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as LoanPurposesEntity);

  let state: LoanPurposesPartialState;

  beforeEach(() => {
    state = {
      loanPurposes: loanPurposesAdapter.setAll(
        [
          createLoanPurposesEntity('PRODUCT-AAA'),
          createLoanPurposesEntity('PRODUCT-BBB'),
          createLoanPurposesEntity('PRODUCT-CCC'),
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

  describe('LoanPurposes Selectors', () => {
    it('getAllLoanPurposes() should return the list of LoanPurposes', () => {
      const results = LoanPurposesSelectors.getAllLoanPurposes(state);
      const selId = getLoanPurposesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = LoanPurposesSelectors.getSelected(
        state
      ) as LoanPurposesEntity;
      const selId = getLoanPurposesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getLoanPurposesLoaded() should return the current "loaded" status', () => {
      const result = LoanPurposesSelectors.getLoanPurposesLoaded(state);

      expect(result).toBe(true);
    });

    it('getLoanPurposesError() should return the current "error" state', () => {
      const result = LoanPurposesSelectors.getLoanPurposesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
