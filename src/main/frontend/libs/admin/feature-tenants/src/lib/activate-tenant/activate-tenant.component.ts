import { Component, OnInit, Output, EventEmitter, Input, OnDestroy } from '@angular/core';
import {
  TenantsFacade,
  TenantsEntity,
} from '@kyc/user-management/tenants/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-activate-tenant',
  templateUrl: './activate-tenant.component.html',
  styleUrls: ['./activate-tenant.component.scss']
})
export class ActivateTenantComponent implements OnDestroy {
  @Input() tenant!: TenantsEntity;
  @Output() closeModal = new EventEmitter<boolean>();
  public loadedSubscription = new Subscription();

  constructor(public tenantsFacade: TenantsFacade) {}

  onSubmit() {
    this.tenantsFacade.activateTenant( this.tenant.branchCode);
    this.loadedSubscription = this.tenantsFacade.loaded$.subscribe((val) => {
      return val ? this.closeModal.emit(true) : null;
    });

  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }


}

