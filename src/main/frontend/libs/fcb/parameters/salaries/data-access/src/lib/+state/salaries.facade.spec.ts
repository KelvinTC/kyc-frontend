import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as SalariesActions from './salaries.actions';
import { SalariesEffects } from './salaries.effects';
import { SalariesFacade } from './salaries.facade';
import { SalariesEntity } from './salaries.models';
import {
  SALARIES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './salaries.reducer';
import * as SalariesSelectors from './salaries.selectors';

interface TestSchema {
  salaries: State;
}

describe('SalariesFacade', () => {
  let facade: SalariesFacade;
  let store: Store<TestSchema>;
  const createSalariesEntity = (id: string, name = ''): SalariesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(SALARIES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([SalariesEffects]),
        ],
        providers: [SalariesFacade],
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
      facade = TestBed.inject(SalariesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allSalaries$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allSalaries$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadSalariesSuccess` to manually update list
     */
    it('allSalaries$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allSalaries$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        SalariesActions.loadSalariesSuccess({
          salaries: [createSalariesEntity('AAA'), createSalariesEntity('BBB')],
        })
      );

      list = await readFirst(facade.allSalaries$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
