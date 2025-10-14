import { NgModule } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule, Store } from '@ngrx/store';
import { NxModule } from '@nrwl/angular';
import { readFirst } from '@nrwl/angular/testing';

import * as MediaCheckActions from './media-check.actions';
import { MediaCheckEffects } from './media-check.effects';
import { MediaCheckFacade } from './media-check.facade';
import { MediaCheckEntity } from './media-check.models';
import {
  MEDIA_CHECK_FEATURE_KEY,
  State,
  initialState,
  reducer,
} from './media-check.reducer';
import * as MediaCheckSelectors from './media-check.selectors';

interface TestSchema {
  mediaCheck: State;
}

describe('MediaCheckFacade', () => {
  let facade: MediaCheckFacade;
  let store: Store<TestSchema>;
  const createMediaCheckEntity = (id: string, name = ''): MediaCheckEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('used in NgModule', () => {
    beforeEach(() => {
      @NgModule({
        imports: [
          StoreModule.forFeature(MEDIA_CHECK_FEATURE_KEY, reducer),
          EffectsModule.forFeature([MediaCheckEffects]),
        ],
        providers: [MediaCheckFacade],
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
      facade = TestBed.inject(MediaCheckFacade);
    });

    /**
     * The initially generated facade::loadAll() returns empty array
     */
    it('loadAll() should return empty list with loaded == true', async () => {
      let list = await readFirst(facade.allMediaCheck$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      facade.init();

      list = await readFirst(facade.allMediaCheck$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(true);
    });

    /**
     * Use `loadMediaCheckSuccess` to manually update list
     */
    it('allMediaCheck$ should return the loaded list; and loaded flag == true', async () => {
      let list = await readFirst(facade.allMediaCheck$);
      let isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(0);
      expect(isLoaded).toBe(false);

      store.dispatch(
        MediaCheckActions.loadMediaCheckSuccess({
          mediaCheck: [
            createMediaCheckEntity('AAA'),
            createMediaCheckEntity('BBB'),
          ],
        })
      );

      list = await readFirst(facade.allMediaCheck$);
      isLoaded = await readFirst(facade.loaded$);

      expect(list.length).toBe(2);
      expect(isLoaded).toBe(true);
    });
  });
});
