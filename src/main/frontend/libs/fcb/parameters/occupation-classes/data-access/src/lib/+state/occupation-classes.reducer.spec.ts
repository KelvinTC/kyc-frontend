import { Action } from '@ngrx/store';

import * as OccupationClassesActions from './occupation-classes.actions';
import { OccupationClassesEntity } from './occupation-classes.models';
import { State, initialState, reducer } from './occupation-classes.reducer';

describe('OccupationClasses Reducer', () => {
  const createOccupationClassesEntity = (
    id: string,
    name = ''
  ): OccupationClassesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid OccupationClasses actions', () => {
    it('loadOccupationClassesSuccess should return the list of known OccupationClasses', () => {
      const occupationClasses = [
        createOccupationClassesEntity('PRODUCT-AAA'),
        createOccupationClassesEntity('PRODUCT-zzz'),
      ];
      const action = OccupationClassesActions.loadOccupationClassesSuccess({
        occupationClasses,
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
