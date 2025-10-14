import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UsersFacade } from '@kyc/user-management/users/data-access';

@Component({
  selector: 'kyc-forgot-password-feature',
  templateUrl: './forgot-password-feature.component.html',
  styleUrls: ['./forgot-password-feature.component.scss']
})
export class ForgotPasswordFeatureComponent {
  public btnState$ = this.authFacade.btnState$;
  public isResetPassword: boolean;

  constructor(
    private authFacade: UsersFacade,
    private router: Router
    ) {}


  // onSubmit(username: string) {
  //   this.authFacade.forgotPassword(username);
  //   this.authFacade.loaded$.subscribe((res) => {
  //     if (res) this.router.navigate(['/auth/reset-password']);
  //   });
  // }
}
