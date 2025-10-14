import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as WorldCheckActions from './world-check.actions';
import { WorldCheckEffects } from './world-check.effects';
import { WorldCheckFacade } from './world-check.facade';
import { WorldCheckEntity } from './world-check.models';
import {
  WORLD_CHECK_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './world-check.reducer';
import * as WorldCheckSelectors from './world-check.selectors';

interface TestSchema {
  worldCheck: State;
}

describe('WorldCheckFacade', () => {
  let facade: WorldCheckFacade;
  let store: Store<TestSchema>;
  const createWorldCheckEntity = (id: string, name = ''): WorldCheckEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(WORLD_CHECK_FEATURE_KEY, reducer),
          EffectsModule.forFeature([WorldCheckEffects]),
        ],
        providers: [WorldCheckFacade],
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
      facade = TestBed.inject(WorldCheckFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allWorldCheck$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allWorldCheck$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadWorldCheckSuccess` to manually update list
     */
    it('allWorldCheck$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allWorldCheck$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        WorldCheckActions.loadWorldCheckSuccess({
          worldCheck: [
            createWorldCheckEntity('AAA'),
            createWorldCheckEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allWorldCheck$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
