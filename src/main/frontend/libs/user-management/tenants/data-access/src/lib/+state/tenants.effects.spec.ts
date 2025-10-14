import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as TenantsActions from './tenants.actions';
import { TenantsEffects } from './tenants.effects';

describe('TenantsEffects', () => {
  let actions: Observable<Action>;
  let effects: TenantsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        TenantsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(TenantsEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: TenantsActions.init() });

      const expected = hot('-a-|', {
        a: TenantsActions.loadTenantsSuccess({ tenants: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
