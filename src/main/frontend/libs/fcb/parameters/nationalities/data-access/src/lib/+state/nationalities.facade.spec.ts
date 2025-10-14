import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as NationalitiesActions from './nationalities.actions';
import { NationalitiesEffects } from './nationalities.effects';
import { NationalitiesFacade } from './nationalities.facade';
import { NationalitiesEntity } from './nationalities.models';
import {
  NATIONALITIES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './nationalities.reducer';
import * as NationalitiesSelectors from './nationalities.selectors';

interface TestSchema {
  nationalities: State;
}

describe('NationalitiesFacade', () => {
  let facade: NationalitiesFacade;
  let store: Store<TestSchema>;
  const createNationalitiesEntity = (
    id: string,
    name = ''
  ): NationalitiesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(NATIONALITIES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([NationalitiesEffects]),
        ],
        providers: [NationalitiesFacade],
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
      facade = TestBed.inject(NationalitiesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allNationalities$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allNationalities$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadNationalitiesSuccess` to manually update list
     */
    it('allNationalities$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allNationalities$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        NationalitiesActions.loadNationalitiesSuccess({
          nationalities: [
            createNationalitiesEntity('AAA'),
            createNationalitiesEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allNationalities$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
