import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as AuditsActions from './audits.actions';
import { AuditsEffects } from './audits.effects';

describe('AuditsEffects', () => {
  let actions: Observable<Action>;
  let effects: AuditsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        AuditsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(AuditsEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: AuditsActions.init() });

      const expected = hot('-a-|', {
        a: AuditsActions.loadAuditsSuccess({ audits: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
