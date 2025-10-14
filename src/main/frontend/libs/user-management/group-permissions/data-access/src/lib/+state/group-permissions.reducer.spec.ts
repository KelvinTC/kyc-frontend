import { Action } from '@ngrx/store';

import * as GroupPermissionsActions from './group-permissions.actions';
import { GroupPermissionsEntity } from './group-permissions.models';
import { State, initialState, reducer } from './group-permissions.reducer';

describe('GroupPermissions Reducer', () => {
  const createGroupPermissionsEntity = (
    id: string,
    name = ''
  ): GroupPermissionsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid GroupPermissions actions', () => {
    it('loadGroupPermissionsSuccess should return the list of known GroupPermissions', () => {
      const groupPermissions = [
        createGroupPermissionsEntity('PRODUCT-AAA'),
        createGroupPermissionsEntity('PRODUCT-zzz'),
      ];
      const action = GroupPermissionsActions.loadGroupPermissionsSuccess({
        groupPermissions,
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
