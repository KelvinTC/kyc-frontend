import { Action } from '@ngrx/store';

import * as EGovActions from './e-gov.actions';
import { EGovEntity } from './e-gov.models';
import { State, initialState, reducer } from './e-gov.reducer';

describe('EGov Reducer', () => {
  const createEGovEntity = (id: string, name = ''): EGovEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid EGov actions', () => {
    it('loadEGovSuccess should return the list of known EGov', () => {
      const eGov = [
        createEGovEntity('PRODUCT-AAA'),
        createEGovEntity('PRODUCT-zzz'),
      ];
      const action = EGovActions.loadEGovSuccess({ eGov });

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
