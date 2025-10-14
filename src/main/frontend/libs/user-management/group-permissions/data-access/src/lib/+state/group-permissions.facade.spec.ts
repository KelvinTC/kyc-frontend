import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as GroupPermissionsActions from './group-permissions.actions';
import { GroupPermissionsEffects } from './group-permissions.effects';
import { GroupPermissionsFacade } from './group-permissions.facade';
import { GroupPermissionsEntity } from './group-permissions.models';
import {
  GROUP_PERMISSIONS_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './group-permissions.reducer';
import * as GroupPermissionsSelectors from './group-permissions.selectors';

interface TestSchema {
  groupPermissions: State;
}

describe('GroupPermissionsFacade', () => {
  let facade: GroupPermissionsFacade;
  let store: Store<TestSchema>;
  const createGroupPermissionsEntity = (
    id: string,
    name = ''
  ): GroupPermissionsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(GROUP_PERMISSIONS_FEATURE_KEY, reducer),
          EffectsModule.forFeature([GroupPermissionsEffects]),
        ],
        providers: [GroupPermissionsFacade],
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
      facade = TestBed.inject(GroupPermissionsFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allGroupPermissions$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allGroupPermissions$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadGroupPermissionsSuccess` to manually update list
     */
    it('allGroupPermissions$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allGroupPermissions$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        GroupPermissionsActions.loadGroupPermissionsSuccess({
          groupPermissions: [
            createGroupPermissionsEntity('AAA'),
            createGroupPermissionsEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allGroupPermissions$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
