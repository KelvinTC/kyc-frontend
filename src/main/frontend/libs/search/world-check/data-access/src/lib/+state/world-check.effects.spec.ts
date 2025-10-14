import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as WorldCheckActions from './world-check.actions';
import { WorldCheckEffects } from './world-check.effects';

describe('WorldCheckEffects', () => {
  let actions: Observable<Action>;
  let effects: WorldCheckEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        WorldCheckEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(WorldCheckEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: WorldCheckActions.init() });

      const expected = hot('-a-|', {
        a: WorldCheckActions.loadWorldCheckSuccess({ worldCheck: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
