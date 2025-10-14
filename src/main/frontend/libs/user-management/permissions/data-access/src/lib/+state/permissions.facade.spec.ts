import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as PermissionsActions from './permissions.actions';
import { PermissionsEffects } from './permissions.effects';
import { PermissionsFacade } from './permissions.facade';
import { PermissionsEntity } from './permissions.models';
import {
  PERMISSIONS_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './permissions.reducer';
import * as PermissionsSelectors from './permissions.selectors';

interface TestSchema {
  permissions: State;
}

describe('PermissionsFacade', () => {
  let facade: PermissionsFacade;
  let store: Store<TestSchema>;
  const createPermissionsEntity = (
    id: string,
    name = ''
  ): PermissionsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(PERMISSIONS_FEATURE_KEY, reducer),
          EffectsModule.forFeature([PermissionsEffects]),
        ],
        providers: [PermissionsFacade],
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
      facade = TestBed.inject(PermissionsFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allPermissions$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allPermissions$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadPermissionsSuccess` to manually update list
     */
    it('allPermissions$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allPermissions$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        PermissionsActions.loadPermissionsSuccess({
          permissions: [
            createPermissionsEntity('AAA'),
            createPermissionsEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allPermissions$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
