import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as GroupPermissionsActions from './group-permissions.actions';
import { GroupPermissionsEffects } from './group-permissions.effects';

describe('GroupPermissionsEffects', () => {
  let actions: Observable<Action>;
  let effects: GroupPermissionsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        GroupPermissionsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(GroupPermissionsEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: GroupPermissionsActions.init() });

      const expected = hot('-a-|', {
        a: GroupPermissionsActions.loadGroupPermissionsSuccess({
          groupPermissions: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
