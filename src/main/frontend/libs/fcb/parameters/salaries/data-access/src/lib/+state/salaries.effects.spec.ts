import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as SalariesActions from './salaries.actions';
import { SalariesEffects } from './salaries.effects';

describe('SalariesEffects', () => {
  let actions: Observable<Action>;
  let effects: SalariesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        SalariesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(SalariesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: SalariesActions.init() });

      const expected = hot('-a-|', {
        a: SalariesActions.loadSalariesSuccess({ salaries: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
