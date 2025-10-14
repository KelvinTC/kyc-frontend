import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { UsersEntity } from '@kyc/user-management/users/data-access';
import { ClrDatagridStateInterface } from '@clr/angular';

@Component({
  selector: 'kyc-list-users-ui',
  templateUrl: './list-users-ui.component.html',
  styleUrls: ['./list-users-ui.component.scss'],
})
export class ListUsersUiComponent {
  @Input() userList!: UsersEntity[] | null;
  @Input() total!: number;
  @Input() loading!: boolean;
  @Input() placeholderMessage!: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<UsersEntity>();
  @Output() viewSelected = new EventEmitter<UsersEntity>();
  @Output() deregisterSelected = new EventEmitter<UsersEntity>();
}
