import { Action } from '@ngrx/store';

import * as MediaCheckActions from './media-check.actions';
import { MediaCheckEntity } from './media-check.models';
import { State, initialState, reducer } from './media-check.reducer';

describe('MediaCheck Reducer', () => {
  const createMediaCheckEntity = (id: string, name = ''): MediaCheckEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid MediaCheck actions', () => {
    it('loadMediaCheckSuccess should return the list of known MediaCheck', () => {
      const mediaCheck = [
        createMediaCheckEntity('PRODUCT-AAA'),
        createMediaCheckEntity('PRODUCT-zzz'),
      ];
      const action = MediaCheckActions.loadMediaCheckSuccess({ mediaCheck });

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
