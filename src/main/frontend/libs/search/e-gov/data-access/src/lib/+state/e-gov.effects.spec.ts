import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as EGovActions from './e-gov.actions';
import { EGovEffects } from './e-gov.effects';

describe('EGovEffects', () => {
  let actions: Observable<Action>;
  let effects: EGovEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        EGovEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(EGovEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: EGovActions.init() });

      const expected = hot('-a-|', {
        a: EGovActions.loadEGovSuccess({ eGov: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
