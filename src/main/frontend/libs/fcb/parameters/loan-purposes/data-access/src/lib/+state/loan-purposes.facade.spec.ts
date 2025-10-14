import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as LoanPurposesActions from './loan-purposes.actions';
import { LoanPurposesEffects } from './loan-purposes.effects';
import { LoanPurposesFacade } from './loan-purposes.facade';
import { LoanPurposesEntity } from './loan-purposes.models';
import {
  LOAN_PURPOSES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './loan-purposes.reducer';
import * as LoanPurposesSelectors from './loan-purposes.selectors';

interface TestSchema {
  loanPurposes: State;
}

describe('LoanPurposesFacade', () => {
  let facade: LoanPurposesFacade;
  let store: Store<TestSchema>;
  const createLoanPurposesEntity = (
    id: string,
    name = ''
  ): LoanPurposesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(LOAN_PURPOSES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([LoanPurposesEffects]),
        ],
        providers: [LoanPurposesFacade],
      })
      class CustomFeatureModule {}

      @NgModule({
        imports: [
          NxModule.forRoot(),
          StoreModule.forRoot({}),
          EffectsModule.forRoot([]),
          CustomFeatureModule,
        ],
      })
      class RootModule {}
      TestBed.configureTestingModule({ imports: [RootModule] });

      store = TestBed.inject(Store);
      facade = TestBed.inject(LoanPurposesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allLoanPurposes$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allLoanPurposes$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadLoanPurposesSuccess` to manually update list
     */
    it('allLoanPurposes$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allLoanPurposes$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        LoanPurposesActions.loadLoanPurposesSuccess({
          loanPurposes: [
            createLoanPurposesEntity('AAA'),
            createLoanPurposesEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allLoanPurposes$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
