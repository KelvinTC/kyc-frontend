import { Component } from '@angular/core';
import { AuthFacade, Authenticate } from '@kyc/auth/data-access';

@Component({
  selector: 'kyc-login-feature',
  templateUrl: './login-feature.component.html',
  styleUrls: ['./login-feature.component.scss']
})
export class LoginFeatureComponent {
  public btnState$ = this.authFacade.authBtnState$;

  constructor(private authFacade: AuthFacade) {}

  login(credentials: Authenticate) {
    this.authFacade.adminLogin(credentials);
  }

}
