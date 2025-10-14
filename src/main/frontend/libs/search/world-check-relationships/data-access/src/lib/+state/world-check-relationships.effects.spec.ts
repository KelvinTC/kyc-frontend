import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as WorldCheckRelationshipsActions from './world-check-relationships.actions';
import { WorldCheckRelationshipsEffects } from './world-check-relationships.effects';

describe('WorldCheckRelationshipsEffects', () => {
  let actions: Observable<Action>;
  let effects: WorldCheckRelationshipsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        WorldCheckRelationshipsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(WorldCheckRelationshipsEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: WorldCheckRelationshipsActions.init() });

      const expected = hot('-a-|', {
        a: WorldCheckRelationshipsActions.loadWorldCheckRelationshipsSuccess({
          worldCheckRelationships: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
