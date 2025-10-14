import { Action } from '@ngrx/store';

import * as EmployerIndustriesActions from './employer-industries.actions';
import { EmployerIndustriesEntity } from './employer-industries.models';
import { State, initialState, reducer } from './employer-industries.reducer';

describe('EmployerIndustries Reducer', () => {
  const createEmployerIndustriesEntity = (
    id: string,
    name = ''
  ): EmployerIndustriesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid EmployerIndustries actions', () => {
    it('loadEmployerIndustriesSuccess should return the list of known EmployerIndustries', () => {
      const employerIndustries = [
        createEmployerIndustriesEntity('PRODUCT-AAA'),
        createEmployerIndustriesEntity('PRODUCT-zzz'),
      ];
      const action = EmployerIndustriesActions.loadEmployerIndustriesSuccess({
        employerIndustries,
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
