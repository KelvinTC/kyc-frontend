import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as PropertyDensitiesActions from './property-densities.actions';
import { PropertyDensitiesEffects } from './property-densities.effects';

describe('PropertyDensitiesEffects', () => {
  let actions: Observable<Action>;
  let effects: PropertyDensitiesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        PropertyDensitiesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(PropertyDensitiesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: PropertyDensitiesActions.init() });

      const expected = hot('-a-|', {
        a: PropertyDensitiesActions.loadPropertyDensitiesSuccess({
          propertyDensities: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
