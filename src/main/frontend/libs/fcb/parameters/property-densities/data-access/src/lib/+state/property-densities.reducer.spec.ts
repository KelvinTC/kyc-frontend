import { Action } from '@ngrx/store';

import * as PropertyDensitiesActions from './property-densities.actions';
import { PropertyDensitiesEntity } from './property-densities.models';
import { State, initialState, reducer } from './property-densities.reducer';

describe('PropertyDensities Reducer', () => {
  const createPropertyDensitiesEntity = (
    id: string,
    name = ''
  ): PropertyDensitiesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid PropertyDensities actions', () => {
    it('loadPropertyDensitiesSuccess should return the list of known PropertyDensities', () => {
      const propertyDensities = [
        createPropertyDensitiesEntity('PRODUCT-AAA'),
        createPropertyDensitiesEntity('PRODUCT-zzz'),
      ];
      const action = PropertyDensitiesActions.loadPropertyDensitiesSuccess({
        propertyDensities,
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
