import { Action } from '@ngrx/store';

import * as TenantsActions from './tenants.actions';
import { TenantsEntity } from './tenants.models';
import { State, initialState, reducer } from './tenants.reducer';

describe('Tenants Reducer', () => {
  const createTenantsEntity = (id: string, name = ''): TenantsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Tenants actions', () => {
    it('loadTenantsSuccess should return the list of known Tenants', () => {
      const tenants = [
        createTenantsEntity('PRODUCT-AAA'),
        createTenantsEntity('PRODUCT-zzz'),
      ];
      const action = TenantsActions.loadTenantsSuccess({ tenants });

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
