import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as KycActions from './kyc.actions';
import { KycEffects } from './kyc.effects';
import { KycFacade } from './kyc.facade';
import { KycEntity } from './kyc.models';
import { KYC_FEATURE_KEY, State, initialState, reducer } from './kyc.reducer';
import * as KycSelectors from './kyc.selectors';

interface TestSchema {
  kyc: State;
}

describe('KycFacade', () => {
  let facade: KycFacade;
  let store: Store<TestSchema>;
  const createKycEntity = (id: string, name = ''): KycEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(KYC_FEATURE_KEY, reducer),
          EffectsModule.forFeature([KycEffects]),
        ],
        providers: [KycFacade],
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
      facade = TestBed.inject(KycFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allKyc$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allKyc$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadKycSuccess` to manually update list
     */
    it('allKyc$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allKyc$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        KycActions.loadKycSuccess({
          kyc: [createKycEntity('AAA'), createKycEntity('BBB')],
        })
      );

      list = await readFirst(facade.allKyc$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
