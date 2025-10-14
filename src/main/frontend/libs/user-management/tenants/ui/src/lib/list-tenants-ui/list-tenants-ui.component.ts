import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { TenantsEntity } from '@kyc/user-management/tenants/data-access';
import { ClrDatagridStateInterface } from '@clr/angular';

@Component({
  selector: 'kyc-list-tenants-ui',
  templateUrl: './list-tenants-ui.component.html',
  styleUrls: ['./list-tenants-ui.component.scss']
})
export class ListTenantsUiComponent {
  @Input()
  tenantList!: TenantsEntity[] | null;
  @Input()
  total!: number;
  @Input() loading!: boolean;
  @Input()
  placeholderMessage!: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() deleteSelected = new EventEmitter<TenantsEntity>();
}
