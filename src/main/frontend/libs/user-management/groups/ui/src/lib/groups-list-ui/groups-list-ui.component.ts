import { Component, Input, Output, EventEmitter } from '@angular/core';
import { GroupsEntity } from '@kyc/user-management/groups/data-access';
import { ClrDatagridStateInterface } from '@clr/angular';

@Component({
  selector: 'kyc-groups-list-ui',
  templateUrl: './groups-list-ui.component.html',
  styleUrls: ['./groups-list-ui.component.scss']
})
export class GroupsListUiComponent {
  @Input() groupsList: GroupsEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<GroupsEntity>();
  @Output() deleteSelected = new EventEmitter<GroupsEntity>();
  @Output() viewGroupPermissions = new EventEmitter<string | number>();



}
