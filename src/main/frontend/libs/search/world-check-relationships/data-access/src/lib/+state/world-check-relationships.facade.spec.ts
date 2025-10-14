import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as WorldCheckRelationshipsActions from './world-check-relationships.actions';
import { WorldCheckRelationshipsEffects } from './world-check-relationships.effects';
import { WorldCheckRelationshipsFacade } from './world-check-relationships.facade';
import { WorldCheckRelationshipsEntity } from './world-check-relationships.models';
import {
  WORLD_CHECK_RELATIONSHIPS_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './world-check-relationships.reducer';
import * as WorldCheckRelationshipsSelectors from './world-check-relationships.selectors';

interface TestSchema {
  worldCheckRelationships: State;
}

describe('WorldCheckRelationshipsFacade', () => {
  let facade: WorldCheckRelationshipsFacade;
  let store: Store<TestSchema>;
  const createWorldCheckRelationshipsEntity = (
    id: string,
    name = ''
  ): WorldCheckRelationshipsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(
            WORLD_CHECK_RELATIONSHIPS_FEATURE_KEY,
            reducer
          ),
          EffectsModule.forFeature([WorldCheckRelationshipsEffects]),
        ],
        providers: [WorldCheckRelationshipsFacade],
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
      facade = TestBed.inject(WorldCheckRelationshipsFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allWorldCheckRelationships$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allWorldCheckRelationships$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadWorldCheckRelationshipsSuccess` to manually update list
     */
    it('allWorldCheckRelationships$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allWorldCheckRelationships$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        WorldCheckRelationshipsActions.loadWorldCheckRelationshipsSuccess({
          worldCheckRelationships: [
            createWorldCheckRelationshipsEntity('AAA'),
            createWorldCheckRelationshipsEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allWorldCheckRelationships$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
