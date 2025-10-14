import { Action } from '@ngrx/store';

import * as PropertyOwnershipsActions from './property-ownerships.actions';
import { PropertyOwnershipsEntity } from './property-ownerships.models';
import { State, initialState, reducer } from './property-ownerships.reducer';

describe('PropertyOwnerships Reducer', () => {
  const createPropertyOwnershipsEntity = (
    id: string,
    name = ''
  ): PropertyOwnershipsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid PropertyOwnerships actions', () => {
    it('loadPropertyOwnershipsSuccess should return the list of known PropertyOwnerships', () => {
      const propertyOwnerships = [
        createPropertyOwnershipsEntity('PRODUCT-AAA'),
        createPropertyOwnershipsEntity('PRODUCT-zzz'),
      ];
      const action = PropertyOwnershipsActions.loadPropertyOwnershipsSuccess({
        propertyOwnerships,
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
