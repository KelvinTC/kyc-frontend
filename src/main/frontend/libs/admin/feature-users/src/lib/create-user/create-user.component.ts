import { Component, OnInit, Output, EventEmitter, OnDestroy } from '@angular/core';
import {
  UsersFacade,
  CreateUserContext,
} from '@kyc/user-management/users/data-access';
import { GroupsFacade } from '@kyc/user-management/groups/data-access';
// import { CountriesFacade } from '@kyc/parameters/countries/data-access';
// import { GendersFacade } from '@kyc/user-management/gender/data-access';
import { Subscription } from 'rxjs';
import { TenantsFacade } from '@kyc/user-management/tenants/data-access';
import { EnumsService } from '@kyc/shared/data-access';

@Component({
  selector: 'kyc-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.scss']
})
export class CreateUserComponent implements OnInit, OnDestroy {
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

  onSubmit(user: CreateUserContext) {
    this.usersFacade.createUser(user);
    this.loadedSubscription = this.usersFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }



}
