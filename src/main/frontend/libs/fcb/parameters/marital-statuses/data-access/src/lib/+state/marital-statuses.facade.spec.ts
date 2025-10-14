import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as MaritalStatusesActions from './marital-statuses.actions';
import { MaritalStatusesEffects } from './marital-statuses.effects';
import { MaritalStatusesFacade } from './marital-statuses.facade';
import { MaritalStatusesEntity } from './marital-statuses.models';
import {
  MARITAL_STATUSES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './marital-statuses.reducer';
import * as MaritalStatusesSelectors from './marital-statuses.selectors';

interface TestSchema {
  maritalStatuses: State;
}

describe('MaritalStatusesFacade', () => {
  let facade: MaritalStatusesFacade;
  let store: Store<TestSchema>;
  const createMaritalStatusesEntity = (
    id: string,
    name = ''
  ): MaritalStatusesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(MARITAL_STATUSES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([MaritalStatusesEffects]),
        ],
        providers: [MaritalStatusesFacade],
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
      facade = TestBed.inject(MaritalStatusesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allMaritalStatuses$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allMaritalStatuses$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadMaritalStatusesSuccess` to manually update list
     */
    it('allMaritalStatuses$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allMaritalStatuses$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        MaritalStatusesActions.loadMaritalStatusesSuccess({
          maritalStatuses: [
            createMaritalStatusesEntity('AAA'),
            createMaritalStatusesEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allMaritalStatuses$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
