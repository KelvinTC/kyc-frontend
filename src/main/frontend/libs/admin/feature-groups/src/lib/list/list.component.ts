import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
  GroupsFacade,
  GroupsEntity,
} from '@kyc/user-management/groups/data-access';
import { ClrDatagridStateInterface } from '@clr/angular';

@Component({
  selector: 'kyc-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent {
  public placeholderMessage: string;
  public isUpdate: boolean;
  public isCreate: boolean;
  public isDelete: boolean;
  public isViewPermissions: boolean;
  public isAssignPermissions: boolean;
  public selectedGroup: GroupsEntity;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public groupsFacade: GroupsFacade,
    private cdr: ChangeDetectorRef
  ) { }


  public getGroupList(state: ClrDatagridStateInterface) {
    this.groupsFacade.getPaginatedGroups(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isUpdate = false;
    this.isCreate = false;
    this.isDelete = false;
    this.isViewPermissions = false;
    this.isAssignPermissions = false;
    return isRefresh ? this.getGroupList({}) : null;
  }

  updateGroup(group: GroupsEntity) {
    this.selectedGroup = group;
    this.isUpdate = true;
  }

  deleteGroup(group: GroupsEntity) {
    this.selectedGroup = group;
    this.isDelete = true;
  }

  viewGroupPermissions(group: GroupsEntity) {
    this.selectedGroup = group;
    this.isViewPermissions = true;
  }

  assignGroupPermissions(group: GroupsEntity){
    this.isViewPermissions = false;
    this.isAssignPermissions = true;
  }

}
