import {
  AfterViewChecked,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ClrDatagridStateInterface } from '@clr/angular';
import {
  PermissionsFacade,
  PermissionsEntity,
} from '@kyc/user-management/permissions/data-access';

@Component({
  selector: 'kyc-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements AfterViewChecked {

  public placeholderMessage: string;
  public isUpdate: boolean;
  public selectedPermission: PermissionsEntity;

  constructor(
    public permissionsFacade: PermissionsFacade,
    private cdr: ChangeDetectorRef
  ) {}



  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getPermissionList(state: ClrDatagridStateInterface) {
    this.permissionsFacade.getPaginatedPermissions(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isUpdate = false;
    return isRefresh ? this.getPermissionList({}) : null;
  }

  updatePermission(permission: PermissionsEntity) {
    this.selectedPermission = permission;
    this.isUpdate = true;
  }
}
