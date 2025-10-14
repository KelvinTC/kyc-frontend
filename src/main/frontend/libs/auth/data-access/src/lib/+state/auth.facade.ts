import { Injectable } from '@angular/core';
import { select, Store } from '@ngrx/store';

import * as fromAuth from './auth.reducer';
import * as AuthSelectors from './auth.selectors';
import * as AuthActions from './auth.actions';
import { Authenticate, OTP } from './auth.models';

@Injectable()
export class AuthFacade {
  loaded$ = this.store.pipe(select(AuthSelectors.getAuthLoaded));
  authBtnState$ = this.store.pipe(select(AuthSelectors.getAuthBtnState));

  constructor(private store: Store<fromAuth.AuthPartialState>) {}

  adminLogin(credentials: Authenticate) {
    this.store.dispatch(AuthActions.AdminLogin({ credentials }));
  }

  sendOtp(otp: OTP){
    this.store.dispatch(AuthActions.SendOtp({otp}));
  }

  getTenant(){
    this.store.dispatch(AuthActions.GetTenant());
  }


  logout() {
    this.store.dispatch(AuthActions.Logout());
  }
}
