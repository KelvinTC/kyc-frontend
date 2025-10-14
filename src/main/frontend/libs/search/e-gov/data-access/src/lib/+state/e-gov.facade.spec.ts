import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as EGovActions from './e-gov.actions';
import { EGovEffects } from './e-gov.effects';
import { EGovFacade } from './e-gov.facade';
import { EGovEntity } from './e-gov.models';
import {
  E_GOV_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './e-gov.reducer';
import * as EGovSelectors from './e-gov.selectors';

interface TestSchema {
  eGov: State;
}

describe('EGovFacade', () => {
  let facade: EGovFacade;
  let store: Store<TestSchema>;
  const createEGovEntity = (id: string, name = ''): EGovEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(E_GOV_FEATURE_KEY, reducer),
          EffectsModule.forFeature([EGovEffects]),
        ],
        providers: [EGovFacade],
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
      facade = TestBed.inject(EGovFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allEGov$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allEGov$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadEGovSuccess` to manually update list
     */
    it('allEGov$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allEGov$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        EGovActions.loadEGovSuccess({
          eGov: [createEGovEntity('AAA'), createEGovEntity('BBB')],
        })
      );

      list = await readFirst(facade.allEGov$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
