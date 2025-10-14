import { Action } from '@ngrx/store';

import * as PassportCheckActions from './passport-check.actions';
import { PassportCheckEntity } from './passport-check.models';
import { State, initialState, reducer } from './passport-check.reducer';

describe('PassportCheck Reducer', () => {
  const createPassportCheckEntity = (
    id: string,
    name = ''
  ): PassportCheckEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid PassportCheck actions', () => {
    it('loadPassportCheckSuccess should return the list of known PassportCheck', () => {
      const passportCheck = [
        createPassportCheckEntity('PRODUCT-AAA'),
        createPassportCheckEntity('PRODUCT-zzz'),
      ];
      const action = PassportCheckActions.loadPassportCheckSuccess({
        passportCheck,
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
