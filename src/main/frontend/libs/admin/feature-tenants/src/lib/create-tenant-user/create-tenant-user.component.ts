import { Component, OnInit, Output, EventEmitter, Input, OnDestroy } from '@angular/core';
import {
  UsersFacade,
  CreateUserContext,
} from '@kyc/user-management/users/data-access';
import { TenantsEntity, TenantsFacade } from '@kyc/user-management/tenants/data-access';
// import { CountriesFacade } from '@kyc/parameters/countries/data-access';
// import { GendersFacade } from '@kyc/user-management/gender/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-tenant-user',
  templateUrl: './create-tenant-user.component.html',
  styleUrls: ['./create-tenant-user.component.scss']
})
export class CreateTenantUserComponent implements OnInit, OnDestroy {
  @Input() tenant!: TenantsEntity;
  @Output() closeModal = new EventEmitter<boolean>();
  public loadedSubscription = new Subscription();

  constructor(
    public tenantsFacade: TenantsFacade,
  ) { }

  ngOnInit(): void {
    //this.countriesFacade.getAllCountries();
    // this.genderFacade.init();
  }

  // onSubmit(user: CreateUserContext) {
  //   this.usersFacade.adminCreateUser(user);
  //   this.loadedSubscription = this.usersFacade.loaded$.subscribe((res) =>
  //     res ? this.closeModal.emit(true) : null
  //   );
  // }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
