import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as UserPermissionsActions from './user-permissions.actions';
import { UserPermissionsEffects } from './user-permissions.effects';
import { UserPermissionsFacade } from './user-permissions.facade';
import { UserPermissionsEntity } from './user-permissions.models';
import {
  USER_PERMISSIONS_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './user-permissions.reducer';
import * as UserPermissionsSelectors from './user-permissions.selectors';

interface TestSchema {
  userPermissions: State;
}

describe('UserPermissionsFacade', () => {
  let facade: UserPermissionsFacade;
  let store: Store<TestSchema>;
  const createUserPermissionsEntity = (
    id: string,
    name = ''
  ): UserPermissionsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(USER_PERMISSIONS_FEATURE_KEY, reducer),
          EffectsModule.forFeature([UserPermissionsEffects]),
        ],
        providers: [UserPermissionsFacade],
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
      facade = TestBed.inject(UserPermissionsFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allUserPermissions$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allUserPermissions$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadUserPermissionsSuccess` to manually update list
     */
    it('allUserPermissions$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allUserPermissions$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        UserPermissionsActions.loadUserPermissionsSuccess({
          userPermissions: [
            createUserPermissionsEntity('AAA'),
            createUserPermissionsEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allUserPermissions$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
