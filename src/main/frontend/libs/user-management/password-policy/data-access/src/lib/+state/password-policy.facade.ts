import { Injectable } from '@angular/core';

import { select, Store } from '@ngrx/store';

import * as fromPasswordPolicy from './password-policy.reducer';
import * as PasswordPolicySelectors from './password-policy.selectors';
import * as PasswordPolicyActions from './password-policy.actions';
import { PasswordPolicyEntity } from './password-policy.models';

@Injectable()
export class PasswordPolicyFacade {
  loaded$ = this.store.pipe(
    select(PasswordPolicySelectors.getPasswordPolicyLoaded)
  );
  allPasswordPolicy$ = this.store.pipe(
    select(PasswordPolicySelectors.getAllPasswordPolicy)
  );
  selectedPasswordPolicy$ = this.store.pipe(
    select(PasswordPolicySelectors.getSelectedPasswordPolicy)
  );
  loading$ = this.store.pipe(
    select(PasswordPolicySelectors.getPasswordPolicyLoadingState)
  );
  totalPasswordPolicy$ = this.store.pipe(
    select(PasswordPolicySelectors.getTotalPasswordPolicy)
  );
  btnState$ = this.store.pipe(select(PasswordPolicySelectors.getBtnState));

  constructor(
    private store: Store<fromPasswordPolicy.PasswordPolicyPartialState>
  ) {}

  getPasswordPolicy() {
    this.store.dispatch(PasswordPolicyActions.loadPasswordPolicy());
  }

  updatePasswordPolicy(passwordPolicy: PasswordPolicyEntity) {
    this.store.dispatch(
      PasswordPolicyActions.updatePasswordPolicy(passwordPolicy)
    );
  }
}
