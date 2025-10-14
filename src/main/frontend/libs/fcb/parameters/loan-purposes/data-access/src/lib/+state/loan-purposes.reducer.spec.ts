import { Action } from '@ngrx/store';

import * as LoanPurposesActions from './loan-purposes.actions';
import { LoanPurposesEntity } from './loan-purposes.models';
import { State, initialState, reducer } from './loan-purposes.reducer';

describe('LoanPurposes Reducer', () => {
  const createLoanPurposesEntity = (
    id: string,
    name = ''
  ): LoanPurposesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid LoanPurposes actions', () => {
    it('loadLoanPurposesSuccess should return the list of known LoanPurposes', () => {
      const loanPurposes = [
        createLoanPurposesEntity('PRODUCT-AAA'),
        createLoanPurposesEntity('PRODUCT-zzz'),
      ];
      const action = LoanPurposesActions.loadLoanPurposesSuccess({
        loanPurposes,
      });

      const result: State = reducer(initialState, action);

      expect(result.loaded).toBe(true);
      expect(result.ids.length).toBe(2);
    });
  });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });
});
