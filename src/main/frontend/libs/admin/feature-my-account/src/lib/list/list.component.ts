import { Component, OnInit } from '@angular/core';
import {
  UsersFacade,
  UserDataService
} from '@kyc/user-management/users/data-access';
import { Location } from '@angular/common';

@Component({
  selector: 'kyc-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent {
  public isUpdatePassword: boolean;

  constructor(
    public userDataService: UserDataService,
    public usersFacade: UsersFacade,
    public location: Location
  ) {}


  public updatePassword(request: any) {
    // this.usersFacade.updatePasswordRequest(request);
    // this.usersFacade.loaded$.subscribe((res) => {
    //   if (res) this.isUpdatePassword = false;
    // });
  }

  public updateMyAccount(request: any) {
    // this.usersFacade.updatePasswordRequest(request);
    // this.usersFacade.loaded$.subscribe((res) => {
    //   if (res) this.isUpdatePassword = false;
    // });
  }

  public goBack() {
    this.location.back();
  }
}


