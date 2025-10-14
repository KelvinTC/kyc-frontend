import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as EmployerIndustriesActions from './employer-industries.actions';
import { EmployerIndustriesEffects } from './employer-industries.effects';
import { EmployerIndustriesFacade } from './employer-industries.facade';
import { EmployerIndustriesEntity } from './employer-industries.models';
import {
  EMPLOYER_INDUSTRIES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './employer-industries.reducer';
import * as EmployerIndustriesSelectors from './employer-industries.selectors';

interface TestSchema {
  employerIndustries: State;
}

describe('EmployerIndustriesFacade', () => {
  let facade: EmployerIndustriesFacade;
  let store: Store<TestSchema>;
  const createEmployerIndustriesEntity = (
    id: string,
    name = ''
  ): EmployerIndustriesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(EMPLOYER_INDUSTRIES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([EmployerIndustriesEffects]),
        ],
        providers: [EmployerIndustriesFacade],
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
      facade = TestBed.inject(EmployerIndustriesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allEmployerIndustries$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allEmployerIndustries$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadEmployerIndustriesSuccess` to manually update list
     */
    it('allEmployerIndustries$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allEmployerIndustries$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        EmployerIndustriesActions.loadEmployerIndustriesSuccess({
          employerIndustries: [
            createEmployerIndustriesEntity('AAA'),
            createEmployerIndustriesEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allEmployerIndustries$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
