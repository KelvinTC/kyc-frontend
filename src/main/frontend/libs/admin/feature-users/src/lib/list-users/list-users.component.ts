import {
  Component,
  OnInit,
  ChangeDetectorRef,
  AfterViewChecked,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
  UsersFacade,
  UsersEntity,
} from '@kyc/user-management/users/data-access';
import { ClrDatagridStateInterface } from '@clr/angular';

@Component({
  selector: 'kyc-list-users',
  templateUrl: './list-users.component.html',
  styleUrls: ['./list-users.component.scss']
})
export class ListUsersComponent implements AfterViewChecked {
  public loading$ = this.usersFacade.loading$;
  public total$ = this.usersFacade.totalUsers$;
  public users$ = this.usersFacade.allUsers$;
  public placeholderMessage!: string;
  public isUpdate!: boolean;
  public isCreate!: boolean;
  public isDeregister: boolean;
  public selectedUser!: UsersEntity;

  constructor(
    public usersFacade: UsersFacade,
    private cdr: ChangeDetectorRef
  ) { }


  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getUserList(state: ClrDatagridStateInterface) {
    this.usersFacade.getPaginatedUsers(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isUpdate = false;
    this.isCreate = false;
    this.isDeregister = false;
    return isRefresh ? this.getUserList({}) : null;
  }

  updateUser(user: UsersEntity) {
    this.selectedUser = user;
    this.isUpdate = true;
  }



  deregisterSelected(user: UsersEntity) {
    this.selectedUser = user;
    this.isDeregister = true;
  }
}
