import { createAction, props } from '@ngrx/store';
import { PasswordPolicyEntity } from './password-policy.models';

export const loadPasswordPolicy = createAction(
  '[PasswordPolicy] Load Password Policy'
);

export const loadPasswordPolicySuccess = createAction(
  '[PasswordPolicy] Load Password Policy Success',
  props<{ passwordPolicy: PasswordPolicyEntity }>()
);

export const loadPasswordPolicyFailure = createAction(
  '[PasswordPolicy] Load Password Policy Failure',
  props<{ error: any }>()
);

export const updatePasswordPolicy = createAction(
  '[User Manager/Password Policy] Update Password Policy',
  (passwordPolicyDetails: PasswordPolicyEntity) => ({ passwordPolicyDetails })
);

export const updatePasswordPolicySuccess = createAction(
  '[User Manager/Password Policy] Update Password Policy Success',
  (passwordPolicyDetails: PasswordPolicyEntity) => ({ passwordPolicyDetails })
);

export const updatePasswordPolicyFailure = createAction(
  '[User Manager/PasswordPolicy] Update Password Policy Failure',
  props<{ error: Error }>()
);
