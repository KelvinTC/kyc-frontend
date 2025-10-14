import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as SearchPurposesActions from './search-purposes.actions';
import { SearchPurposesEffects } from './search-purposes.effects';
import { SearchPurposesFacade } from './search-purposes.facade';
import { SearchPurposesEntity } from './search-purposes.models';
import {
  SEARCH_PURPOSES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './search-purposes.reducer';
import * as SearchPurposesSelectors from './search-purposes.selectors';

interface TestSchema {
  searchPurposes: State;
}

describe('SearchPurposesFacade', () => {
  let facade: SearchPurposesFacade;
  let store: Store<TestSchema>;
  const createSearchPurposesEntity = (
    id: string,
    name = ''
  ): SearchPurposesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(SEARCH_PURPOSES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([SearchPurposesEffects]),
        ],
        providers: [SearchPurposesFacade],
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
      facade = TestBed.inject(SearchPurposesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allSearchPurposes$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allSearchPurposes$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadSearchPurposesSuccess` to manually update list
     */
    it('allSearchPurposes$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allSearchPurposes$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        SearchPurposesActions.loadSearchPurposesSuccess({
          searchPurposes: [
            createSearchPurposesEntity('AAA'),
            createSearchPurposesEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allSearchPurposes$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
