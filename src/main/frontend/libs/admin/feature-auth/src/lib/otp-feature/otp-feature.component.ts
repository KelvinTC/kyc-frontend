import { Component } from '@angular/core';
import { AuthFacade, OTP } from '@kyc/auth/data-access';

@Component({
  selector: 'kyc-otp-feature',
  templateUrl: './otp-feature.component.html',
  styleUrls: ['./otp-feature.component.scss']
})
export class OtpFeatureComponent {
  public btnState$ = this.authFacade.authBtnState$;

  constructor(private authFacade: AuthFacade) {}

  sendOtp(otp: OTP) {
    this.authFacade.sendOtp(otp);
  }

}
