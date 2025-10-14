import { Component, OnInit } from '@angular/core';
import {
  PasswordPolicyFacade,
  PasswordPolicyEntity,
} from '@kyc/user-management/password-policy/data-access';

@Component({
  selector: 'kyc-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
  constructor(public passwordPolicyFacade: PasswordPolicyFacade) {}

  ngOnInit(): void {
    this.passwordPolicyFacade.getPasswordPolicy();
  }

  public updatePasswordPolicy(request: PasswordPolicyEntity) {
    this.passwordPolicyFacade.updatePasswordPolicy(request);
  }

}
