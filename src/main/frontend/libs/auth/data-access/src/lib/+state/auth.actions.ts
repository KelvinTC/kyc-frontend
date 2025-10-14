import { createAction, props } from '@ngrx/store';
import { Authenticate, OTP, Tenant, Token, UserProfile } from './auth.models';

export const AdminLogin = createAction(
  '[Auth] Login Admin',
  props<{ credentials: Authenticate }>()
);

export const LoginSuccess = createAction(
  '[Auth] Login Success'
);

export const LoginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: Error }>()
);

export const SendOtp = createAction(
  '[Auth] Send Otp',
  props<{ otp: OTP}>()
);

export const SendOtpSuccess = createAction(
  '[Auth] Send Otp Success',
  props<{ userProfile: UserProfile}>()
);

export const SendOtpFailure = createAction(
  '[Auth] Send Otp Failure',
  props<{ error: Error }>()
);

export const GetTenant = createAction(
  '[Auth] Get Tenant',
);

export const GetTenantSuccess = createAction(
  '[Auth] Get Tenant Success',
  props<{tenant: Tenant}>()
);

export const GetTenantFailure = createAction(
  '[Auth] Get Tenant Failure',
  props<{ error: Error }>()
)

export const Logout = createAction('[Auth] Logout');