import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as NationalitiesActions from './nationalities.actions';
import { NationalitiesEffects } from './nationalities.effects';

describe('NationalitiesEffects', () => {
  let actions: Observable<Action>;
  let effects: NationalitiesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        NationalitiesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(NationalitiesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: NationalitiesActions.init() });

      const expected = hot('-a-|', {
        a: NationalitiesActions.loadNationalitiesSuccess({ nationalities: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
