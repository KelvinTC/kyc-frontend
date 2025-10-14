import { Component, OnInit, Output, EventEmitter, Input, OnDestroy } from '@angular/core';
import {
  UsersFacade,
  UsersEntity,
} from '@kyc/user-management/users/data-access';
import { GroupsFacade } from '@kyc/user-management/groups/data-access';
// import { CountriesFacade } from '@kyc/parameters/countries/data-access';
// import { GendersFacade } from '@kyc/user-management/gender/data-access';
import { Subscription } from 'rxjs';
import { TenantsFacade } from '@kyc/user-management/tenants/data-access';
import { EnumsService } from '@kyc/shared/data-access';

@Component({
  selector: 'kyc-update-user',
  templateUrl: './update-user.component.html',
  styleUrls: ['./update-user.component.scss']
})
export class UpdateUserComponent implements OnInit, OnDestroy {
  @Input() selectedUser: UsersEntity;
  @Output() closeModal = new EventEmitter<boolean>();
  public loadedSubscription = new Subscription();
  public allRoles$ = this.enumsService.getRolesList();

  constructor(
    public usersFacade: UsersFacade,
    public branchesFacade: TenantsFacade,
    public enumsService: EnumsService,
  ) { }

  ngOnInit(): void {
    this.branchesFacade.getAllTenants();
  }

  onSubmit(user: UsersEntity) {
    this.usersFacade.updateUser(user,this.selectedUser.id);
    this.loadedSubscription = this.usersFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }



}
