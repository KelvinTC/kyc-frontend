import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as OccupationClassesActions from './occupation-classes.actions';
import { OccupationClassesEffects } from './occupation-classes.effects';
import { OccupationClassesFacade } from './occupation-classes.facade';
import { OccupationClassesEntity } from './occupation-classes.models';
import {
  OCCUPATION_CLASSES_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './occupation-classes.reducer';
import * as OccupationClassesSelectors from './occupation-classes.selectors';

interface TestSchema {
  occupationClasses: State;
}

describe('OccupationClassesFacade', () => {
  let facade: OccupationClassesFacade;
  let store: Store<TestSchema>;
  const createOccupationClassesEntity = (
    id: string,
    name = ''
  ): OccupationClassesEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(OCCUPATION_CLASSES_FEATURE_KEY, reducer),
          EffectsModule.forFeature([OccupationClassesEffects]),
        ],
        providers: [OccupationClassesFacade],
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
      facade = TestBed.inject(OccupationClassesFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allOccupationClasses$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allOccupationClasses$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadOccupationClassesSuccess` to manually update list
     */
    it('allOccupationClasses$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allOccupationClasses$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        OccupationClassesActions.loadOccupationClassesSuccess({
          occupationClasses: [
            createOccupationClassesEntity('AAA'),
            createOccupationClassesEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allOccupationClasses$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
