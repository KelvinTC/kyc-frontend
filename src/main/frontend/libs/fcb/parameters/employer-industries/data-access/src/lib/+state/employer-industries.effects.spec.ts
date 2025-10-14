import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as EmployerIndustriesActions from './employer-industries.actions';
import { EmployerIndustriesEffects } from './employer-industries.effects';

describe('EmployerIndustriesEffects', () => {
  let actions: Observable<Action>;
  let effects: EmployerIndustriesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        EmployerIndustriesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(EmployerIndustriesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: EmployerIndustriesActions.init() });

      const expected = hot('-a-|', {
        a: EmployerIndustriesActions.loadEmployerIndustriesSuccess({
          employerIndustries: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
