import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as SearchPurposesActions from './search-purposes.actions';
import { SearchPurposesEffects } from './search-purposes.effects';

describe('SearchPurposesEffects', () => {
  let actions: Observable<Action>;
  let effects: SearchPurposesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        SearchPurposesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(SearchPurposesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: SearchPurposesActions.init() });

      const expected = hot('-a-|', {
        a: SearchPurposesActions.loadSearchPurposesSuccess({
          searchPurposes: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
