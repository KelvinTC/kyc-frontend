import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as LoanPurposesActions from './loan-purposes.actions';
import { LoanPurposesEffects } from './loan-purposes.effects';

describe('LoanPurposesEffects', () => {
  let actions: Observable<Action>;
  let effects: LoanPurposesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        LoanPurposesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(LoanPurposesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: LoanPurposesActions.init() });

      const expected = hot('-a-|', {
        a: LoanPurposesActions.loadLoanPurposesSuccess({ entityDetails: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
