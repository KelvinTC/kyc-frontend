import { Component, OnInit, ChangeDetectorRef, Input, EventEmitter, Output } from '@angular/core';
import { GroupPermissionsFacade } from '@kyc/user-management/group-permissions/data-access';
import { ActivatedRoute, Router } from '@angular/router';
import { GroupsEntity, GroupsFacade } from '@kyc/user-management/groups/data-access';

@Component({
  selector: 'kyc-view-permisiions',
  templateUrl: './view-permisiions.component.html',
  styleUrls: ['./view-permisiions.component.scss']
})
export class ViewPermisiionsComponent implements OnInit {
@Input() selectedGroup: GroupsEntity;
@Output() assignPermissions = new EventEmitter();
@Output() closeModal = new EventEmitter();

  constructor(
    public groupPermissionsFacade: GroupPermissionsFacade,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public groupsFacade: GroupsFacade,
  ) { }

  ngOnInit(): void {
    this.groupPermissionsFacade.getAllGroupPermissions(
      this.selectedGroup.id
    );
    this.cdr.detectChanges();
  }

  assignGroupPermissions(group: GroupsEntity) {
    this.assignPermissions.emit(group);
  }

}
