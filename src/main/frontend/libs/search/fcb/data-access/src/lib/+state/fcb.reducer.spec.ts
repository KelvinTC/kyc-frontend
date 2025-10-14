import { Action } from '@ngrx/store';

import * as FcbActions from './fcb.actions';
import { FcbEntity } from './fcb.models';
import { State, initialState, reducer } from './fcb.reducer';

describe('Fcb Reducer', () => {
  const createFcbEntity = (id: string, name = ''): FcbEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Fcb actions', () => {
    it('loadFcbSuccess should return the list of known Fcb', () => {
      const fcb = [
        createFcbEntity('PRODUCT-AAA'),
        createFcbEntity('PRODUCT-zzz'),
      ];
      const action = FcbActions.loadFcbSuccess({ fcb });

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
