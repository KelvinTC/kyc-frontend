import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as FcbActions from './fcb.actions';
import { FcbEffects } from './fcb.effects';
import { FcbFacade } from './fcb.facade';
import { FcbEntity } from './fcb.models';
import { FCB_FEATURE_KEY, State, initialState, reducer } from './fcb.reducer';
import * as FcbSelectors from './fcb.selectors';

interface TestSchema {
  fcb: State;
}

describe('FcbFacade', () => {
  let facade: FcbFacade;
  let store: Store<TestSchema>;
  const createFcbEntity = (id: string, name = ''): FcbEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(FCB_FEATURE_KEY, reducer),
          EffectsModule.forFeature([FcbEffects]),
        ],
        providers: [FcbFacade],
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
      facade = TestBed.inject(FcbFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allFcb$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allFcb$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadFcbSuccess` to manually update list
     */
    it('allFcb$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allFcb$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        FcbActions.loadFcbSuccess({
          fcb: [createFcbEntity('AAA'), createFcbEntity('BBB')],
        })
      );

      list = await readFirst(facade.allFcb$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
