import { Component, OnInit, Output, EventEmitter, Input, OnDestroy } from '@angular/core';
import {
  TenantsFacade,
  TenantsEntity,
  TenantDeactivationContext,
} from '@kyc/user-management/tenants/data-access';
import { Subscription } from 'rxjs';


@Component({
  selector: 'kyc-deactivate-tenant',
  templateUrl: './deactivate-tenant.component.html',
  styleUrls: ['./deactivate-tenant.component.scss']
})
export class DeactivateTenantComponent implements OnDestroy {
  @Input() tenant!: TenantsEntity;
  @Output() closeModal = new EventEmitter<boolean>();
  public loadedSubscription = new Subscription();

  constructor(public tenantsFacade: TenantsFacade) {}

  onSubmit( ) {
    this.tenantsFacade.deleteTenant( this.tenant.branchCode);
    this.loadedSubscription = this.tenantsFacade.loaded$.subscribe((val) => {
      return val ? this.closeModal.emit(true) : null;
    });
    

  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
