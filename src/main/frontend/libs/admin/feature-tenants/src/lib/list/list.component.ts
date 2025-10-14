import {
  Component,
  OnInit,
  ChangeDetectorRef,
  AfterViewChecked,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
  TenantsFacade,
  TenantsEntity,
} from '@kyc/user-management/tenants/data-access';
import { ClrDatagridStateInterface } from '@clr/angular';

@Component({
  selector: 'kyc-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements AfterViewChecked {
  public loading$ = this.tenantsFacade.loading$;
  public total$ = this.tenantsFacade.totalTenants$;
  public tenants$ = this.tenantsFacade.allTenants$;
  public placeholderMessage!: string;
  public isCreate!: boolean;
  public isDelete!: boolean;
  public selectedTenant!: TenantsEntity;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public tenantsFacade: TenantsFacade,
    private cdr: ChangeDetectorRef
  ) { }


  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getTenantList(state: ClrDatagridStateInterface) {
    this.tenantsFacade.getPaginatedTenants(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isCreate = false;
    this.isDelete = false;
    return isRefresh ? this.getTenantList({}) : null;
  }

  deleteTenant(tenant: TenantsEntity) {
    this.selectedTenant = tenant;
    this.isDelete = true;
  }

}
