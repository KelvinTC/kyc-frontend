import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as PassportCheckActions from './passport-check.actions';
import { PassportCheckEffects } from './passport-check.effects';

describe('PassportCheckEffects', () => {
  let actions: Observable<Action>;
  let effects: PassportCheckEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        PassportCheckEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(PassportCheckEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: PassportCheckActions.init() });

      const expected = hot('-a-|', {
        a: PassportCheckActions.loadPassportCheckSuccess({ passportCheck: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
