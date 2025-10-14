import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as FcbActions from './fcb.actions';
import { FcbEffects } from './fcb.effects';

describe('FcbEffects', () => {
  let actions: Observable<Action>;
  let effects: FcbEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        FcbEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(FcbEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: FcbActions.init() });

      const expected = hot('-a-|', {
        a: FcbActions.loadFcbSuccess({ fcb: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
