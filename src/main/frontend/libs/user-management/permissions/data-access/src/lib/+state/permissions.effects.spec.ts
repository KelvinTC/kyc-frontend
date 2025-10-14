import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as PermissionsActions from './permissions.actions';
import { PermissionsEffects } from './permissions.effects';

describe('PermissionsEffects', () => {
  let actions: Observable<Action>;
  let effects: PermissionsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        PermissionsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(PermissionsEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: PermissionsActions.init() });

      const expected = hot('-a-|', {
        a: PermissionsActions.loadPermissionsSuccess({ permissions: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
