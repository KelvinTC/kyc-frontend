import { Action } from '@ngrx/store';

import * as MaritalStatusesActions from './marital-statuses.actions';
import { MaritalStatusesEntity } from './marital-statuses.models';
import { State, initialState, reducer } from './marital-statuses.reducer';

describe('MaritalStatuses Reducer', () => {
  const createMaritalStatusesEntity = (
    id: string,
    name = ''
  ): MaritalStatusesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid MaritalStatuses actions', () => {
    it('loadMaritalStatusesSuccess should return the list of known MaritalStatuses', () => {
      const maritalStatuses = [
        createMaritalStatusesEntity('PRODUCT-AAA'),
        createMaritalStatusesEntity('PRODUCT-zzz'),
      ];
      const action = MaritalStatusesActions.loadMaritalStatusesSuccess({
        maritalStatuses,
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
