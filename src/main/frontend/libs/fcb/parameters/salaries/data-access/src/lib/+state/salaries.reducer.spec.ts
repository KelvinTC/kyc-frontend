import { Action } from '@ngrx/store';

import * as SalariesActions from './salaries.actions';
import { SalariesEntity } from './salaries.models';
import { State, initialState, reducer } from './salaries.reducer';

describe('Salaries Reducer', () => {
  const createSalariesEntity = (id: string, name = ''): SalariesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Salaries actions', () => {
    it('loadSalariesSuccess should return the list of known Salaries', () => {
      const salaries = [
        createSalariesEntity('PRODUCT-AAA'),
        createSalariesEntity('PRODUCT-zzz'),
      ];
      const action = SalariesActions.loadSalariesSuccess({ salaries });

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
