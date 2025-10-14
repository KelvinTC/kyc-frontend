import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as PasswordPolicyActions from './password-policy.actions';
import { PasswordPolicyEffects } from './password-policy.effects';
import { PasswordPolicyFacade } from './password-policy.facade';
import { PasswordPolicyEntity } from './password-policy.models';
import {
  PASSWORD_POLICY_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './password-policy.reducer';
import * as PasswordPolicySelectors from './password-policy.selectors';

interface TestSchema {
  passwordPolicy: State;
}

describe('PasswordPolicyFacade', () => {
  let facade: PasswordPolicyFacade;
  let store: Store<TestSchema>;
  const createPasswordPolicyEntity = (
    id: string,
    name = ''
  ): PasswordPolicyEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(PASSWORD_POLICY_FEATURE_KEY, reducer),
          EffectsModule.forFeature([PasswordPolicyEffects]),
        ],
        providers: [PasswordPolicyFacade],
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
      facade = TestBed.inject(PasswordPolicyFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allPasswordPolicy$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allPasswordPolicy$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadPasswordPolicySuccess` to manually update list
     */
    it('allPasswordPolicy$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allPasswordPolicy$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        PasswordPolicyActions.loadPasswordPolicySuccess({
          passwordPolicy: [
            createPasswordPolicyEntity('AAA'),
            createPasswordPolicyEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allPasswordPolicy$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
