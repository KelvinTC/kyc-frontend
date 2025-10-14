import { Action } from '@ngrx/store';

import * as WorldCheckActions from './world-check.actions';
import { WorldCheckEntity } from './world-check.models';
import { State, initialState, reducer } from './world-check.reducer';

describe('WorldCheck Reducer', () => {
  const createWorldCheckEntity = (id: string, name = ''): WorldCheckEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid WorldCheck actions', () => {
    it('loadWorldCheckSuccess should return the list of known WorldCheck', () => {
      const worldCheck = [
        createWorldCheckEntity('PRODUCT-AAA'),
        createWorldCheckEntity('PRODUCT-zzz'),
      ];
      const action = WorldCheckActions.loadWorldCheckSuccess({ worldCheck });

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
