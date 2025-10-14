import { Action } from '@ngrx/store';

import * as KycActions from './kyc.actions';
import { KycEntity } from './kyc.models';
import { State, initialState, reducer } from './kyc.reducer';

describe('Kyc Reducer', () => {
  const createKycEntity = (id: string, name = ''): KycEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Kyc actions', () => {
    it('loadKycSuccess should return the list of known Kyc', () => {
      const kyc = [
        createKycEntity('PRODUCT-AAA'),
        createKycEntity('PRODUCT-zzz'),
      ];
      const action = KycActions.loadKycSuccess({ kyc });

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
