import { Action } from '@ngrx/store';

import * as NationalitiesActions from './nationalities.actions';
import { NationalitiesEntity } from './nationalities.models';
import { State, initialState, reducer } from './nationalities.reducer';

describe('Nationalities Reducer', () => {
  const createNationalitiesEntity = (
    id: string,
    name = ''
  ): NationalitiesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Nationalities actions', () => {
    it('loadNationalitiesSuccess should return the list of known Nationalities', () => {
      const nationalities = [
        createNationalitiesEntity('PRODUCT-AAA'),
        createNationalitiesEntity('PRODUCT-zzz'),
      ];
      const action = NationalitiesActions.loadNationalitiesSuccess({
        nationalities,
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
