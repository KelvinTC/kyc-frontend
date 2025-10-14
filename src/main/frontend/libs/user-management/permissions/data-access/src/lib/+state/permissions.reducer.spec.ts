import { Action } from '@ngrx/store';

import * as PermissionsActions from './permissions.actions';
import { PermissionsEntity } from './permissions.models';
import { State, initialState, reducer } from './permissions.reducer';

describe('Permissions Reducer', () => {
  const createPermissionsEntity = (
    id: string,
    name = ''
  ): PermissionsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Permissions actions', () => {
    it('loadPermissionsSuccess should return the list of known Permissions', () => {
      const permissions = [
        createPermissionsEntity('PRODUCT-AAA'),
        createPermissionsEntity('PRODUCT-zzz'),
      ];
      const action = PermissionsActions.loadPermissionsSuccess({ permissions });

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
