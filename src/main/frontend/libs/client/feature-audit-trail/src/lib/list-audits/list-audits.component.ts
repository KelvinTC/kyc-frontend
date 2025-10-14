import { Component, ChangeDetectorRef } from '@angular/core';
import { AuditsFacade } from '@kyc/audit-trail/data-access';
import { ClrDatagridStateInterface } from '@clr/angular';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-list-audits',
  templateUrl: './list-audits.component.html',
  styleUrls: ['./list-audits.component.scss']
})
export class ListAuditsComponent {
  public placeholderMessage: string;

  optionsCheckboxPeriod: any;
  fromDate: string;
  toDate: string;
  maxDate: string;

  constructor(
    public auditsFacade: AuditsFacade,
    private cdr: ChangeDetectorRef,
  ) { }



  public getAuditList(state: ClrDatagridStateInterface) {
    this.auditsFacade.getPaginatedAudits(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    return isRefresh ? this.getAuditList({}) : null;
  }

  resetForm() {
    this.optionsCheckboxPeriod = '';
    this.fromDate = '';
    this.toDate = '';
  }



}
