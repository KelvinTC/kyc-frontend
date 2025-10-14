import { Action } from '@ngrx/store';

import * as WorldCheckRelationshipsActions from './world-check-relationships.actions';
import { WorldCheckRelationshipsEntity } from './world-check-relationships.models';
import {
  State,
  initialState,
  reducer,
} from './world-check-relationships.reducer';

describe('WorldCheckRelationships Reducer', () => {
  const createWorldCheckRelationshipsEntity = (
    id: string,
    name = ''
  ): WorldCheckRelationshipsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid WorldCheckRelationships actions', () => {
    it('loadWorldCheckRelationshipsSuccess should return the list of known WorldCheckRelationships', () => {
      const worldCheckRelationships = [
        createWorldCheckRelationshipsEntity('PRODUCT-AAA'),
        createWorldCheckRelationshipsEntity('PRODUCT-zzz'),
      ];
      const action =
        WorldCheckRelationshipsActions.loadWorldCheckRelationshipsSuccess({
          worldCheckRelationships,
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
