import { Component, Output, EventEmitter, OnDestroy } from '@angular/core';
import {
  TenantsFacade,
  tenantContext,
} from '@kyc/user-management/tenants/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-tenant',
  templateUrl: './create-tenant.component.html',
  styleUrls: ['./create-tenant.component.scss']
})
export class CreateTenantComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(
    public tenantsFacade: TenantsFacade
  ) { }

  onSubmit(tenant: tenantContext) {
    this.tenantsFacade.createTenant(tenant);
    this.loadedSubscription = this.tenantsFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
