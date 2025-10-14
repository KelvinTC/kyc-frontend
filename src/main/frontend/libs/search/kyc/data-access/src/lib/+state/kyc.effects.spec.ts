import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as KycActions from './kyc.actions';
import { KycEffects } from './kyc.effects';

describe('KycEffects', () => {
  let actions: Observable<Action>;
  let effects: KycEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        KycEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(KycEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: KycActions.init() });

      const expected = hot('-a-|', {
        a: KycActions.loadKycSuccess({ kyc: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
