import { Component, OnInit } from '@angular/core';
import {
  UsersFacade,
  UserDataService,
} from '@kyc/user-management/users/data-access';
import { PasswordPolicyFacade } from '@kyc/user-management/password-policy/data-access';

@Component({
  selector: 'kyc-user-information',
  templateUrl: './user-information.component.html',
  styleUrls: ['./user-information.component.scss']
})
export class UserInformationComponent implements OnInit {
  public isUpdatePassword: boolean;

  constructor(
    public userDataService: UserDataService,
    public usersFacade: UsersFacade,
    public passwordPolicyFacade: PasswordPolicyFacade
  ) {}

  ngOnInit(): void {
    this.passwordPolicyFacade.getPasswordPolicy();
  }

  // public updatePassword(request: UpdatePasswordContext) {
  //   this.usersFacade.updatePasswordRequest(request);
  //   this.usersFacade.loaded$.subscribe((res) => {
  //     if (res) this.isUpdatePassword = false;
  //   });
  // }
}
