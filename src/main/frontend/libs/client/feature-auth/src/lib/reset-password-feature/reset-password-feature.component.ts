import { Component, Output, EventEmitter } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { Router } from '@angular/router';
import {
  UsersFacade
} from '@kyc/user-management/users/data-access';
import { PasswordPolicyFacade } from '@kyc/user-management/password-policy/data-access';

@Component({
  selector: 'kyc-reset-password-feature',
  templateUrl: './reset-password-feature.component.html',
  styleUrls: ['./reset-password-feature.component.scss']
})
export class ResetPasswordFeatureComponent {
  public btnState$ = this.usersFacade.btnState$;
  constructor(
    private usersFacade: UsersFacade,
    public passwordPolicyFacade: PasswordPolicyFacade,
    private router: Router
  ) { }


  onSubmit(credentials: any) {
    // this.usersFacade.resetPassword(credentials);
    // this.usersFacade.loaded$.subscribe((res) => {
    //   this.router.navigate(['/auth/login']);
    // });
  }

}
