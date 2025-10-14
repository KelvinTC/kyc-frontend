import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as TenantsActions from './tenants.actions';
import { TenantsEffects } from './tenants.effects';
import { TenantsFacade } from './tenants.facade';
import { TenantsEntity } from './tenants.models';
import {
  TENANTS_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './tenants.reducer';
import * as TenantsSelectors from './tenants.selectors';

interface TestSchema {
  tenants: State;
}

describe('TenantsFacade', () => {
  let facade: TenantsFacade;
  let store: Store<TestSchema>;
  const createTenantsEntity = (id: string, name = ''): TenantsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(TENANTS_FEATURE_KEY, reducer),
          EffectsModule.forFeature([TenantsEffects]),
        ],
        providers: [TenantsFacade],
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
      facade = TestBed.inject(TenantsFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allTenants$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allTenants$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadTenantsSuccess` to manually update list
     */
    it('allTenants$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allTenants$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        TenantsActions.loadTenantsSuccess({
          tenants: [createTenantsEntity('AAA'), createTenantsEntity('BBB')],
        })
      );

      list = await readFirst(facade.allTenants$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
