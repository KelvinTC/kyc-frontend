import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as PropertyOwnershipsActions from './property-ownerships.actions';
import { PropertyOwnershipsEffects } from './property-ownerships.effects';
import { PropertyOwnershipsFacade } from './property-ownerships.facade';
import { PropertyOwnershipsEntity } from './property-ownerships.models';
import {
  PROPERTY_OWNERSHIPS_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './property-ownerships.reducer';
import * as PropertyOwnershipsSelectors from './property-ownerships.selectors';

interface TestSchema {
  propertyOwnerships: State;
}

describe('PropertyOwnershipsFacade', () => {
  let facade: PropertyOwnershipsFacade;
  let store: Store<TestSchema>;
  const createPropertyOwnershipsEntity = (
    id: string,
    name = ''
  ): PropertyOwnershipsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(PROPERTY_OWNERSHIPS_FEATURE_KEY, reducer),
          EffectsModule.forFeature([PropertyOwnershipsEffects]),
        ],
        providers: [PropertyOwnershipsFacade],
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
      facade = TestBed.inject(PropertyOwnershipsFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allPropertyOwnerships$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allPropertyOwnerships$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadPropertyOwnershipsSuccess` to manually update list
     */
    it('allPropertyOwnerships$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allPropertyOwnerships$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        PropertyOwnershipsActions.loadPropertyOwnershipsSuccess({
          propertyOwnerships: [
            createPropertyOwnershipsEntity('AAA'),
            createPropertyOwnershipsEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allPropertyOwnerships$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
