import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { NxModule } from '@nrwl/angular';
import { hot } from '@nrwl/angular/testing';
import { Observable } from 'rxjs';

import * as OccupationClassesActions from './occupation-classes.actions';
import { OccupationClassesEffects } from './occupation-classes.effects';

describe('OccupationClassesEffects', () => {
  let actions: Observable<Action>;
  let effects: OccupationClassesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NxModule.forRoot()],
      providers: [
        OccupationClassesEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(OccupationClassesEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: OccupationClassesActions.init() });

      const expected = hot('-a-|', {
        a: OccupationClassesActions.loadOccupationClassesSuccess({
          occupationClasses: [],
        }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
