import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as UserPermissionsActions from './user-permissions.actions';
import { UserPermissionsEffects } from './user-permissions.effects';

describe('UserPermissionsEffects', () => {
  let actions: Observable<Action>;
  let effects: UserPermissionsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        UserPermissionsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(UserPermissionsEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: UserPermissionsActions.init() });

      const expected = hot('-a-|', {
        a: UserPermissionsActions.loadUserPermissionsSuccess({
          userPermissions: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
