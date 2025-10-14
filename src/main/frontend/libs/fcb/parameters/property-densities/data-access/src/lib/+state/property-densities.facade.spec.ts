import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as PropertyDensitiesActions from './property-densities.actions';
import { PropertyDensitiesEffects } from './property-densities.effects';
import { PropertyDensitiesFacade } from './property-densities.facade';
import { PropertyDensitiesEntity } from './property-densities.models';
import {
  PROPERTY_DENSITIES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './property-densities.reducer';
import * as PropertyDensitiesSelectors from './property-densities.selectors';

interface TestSchema {
  propertyDensities: State;
}

describe('PropertyDensitiesFacade', () => {
  let facade: PropertyDensitiesFacade;
  let store: Store<TestSchema>;
  const createPropertyDensitiesEntity = (
    id: string,
    name = ''
  ): PropertyDensitiesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(PROPERTY_DENSITIES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([PropertyDensitiesEffects]),
        ],
        providers: [PropertyDensitiesFacade],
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
      facade = TestBed.inject(PropertyDensitiesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allPropertyDensities$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allPropertyDensities$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadPropertyDensitiesSuccess` to manually update list
     */
    it('allPropertyDensities$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allPropertyDensities$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        PropertyDensitiesActions.loadPropertyDensitiesSuccess({
          propertyDensities: [
            createPropertyDensitiesEntity('AAA'),
            createPropertyDensitiesEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allPropertyDensities$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
