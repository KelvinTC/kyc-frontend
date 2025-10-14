import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as MaritalStatusesActions from './marital-statuses.actions';
import { MaritalStatusesEffects } from './marital-statuses.effects';

describe('MaritalStatusesEffects', () => {
  let actions: Observable<Action>;
  let effects: MaritalStatusesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        MaritalStatusesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(MaritalStatusesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: MaritalStatusesActions.init() });

      const expected = hot('-a-|', {
        a: MaritalStatusesActions.loadMaritalStatusesSuccess({
          maritalStatuses: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
