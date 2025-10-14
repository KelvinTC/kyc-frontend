import { Action } from '@ngrx/store';

import * as SearchPurposesActions from './search-purposes.actions';
import { SearchPurposesEntity } from './search-purposes.models';
import { State, initialState, reducer } from './search-purposes.reducer';

describe('SearchPurposes Reducer', () => {
  const createSearchPurposesEntity = (
    id: string,
    name = ''
  ): SearchPurposesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid SearchPurposes actions', () => {
    it('loadSearchPurposesSuccess should return the list of known SearchPurposes', () => {
      const searchPurposes = [
        createSearchPurposesEntity('PRODUCT-AAA'),
        createSearchPurposesEntity('PRODUCT-zzz'),
      ];
      const action = SearchPurposesActions.loadSearchPurposesSuccess({
        searchPurposes,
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
