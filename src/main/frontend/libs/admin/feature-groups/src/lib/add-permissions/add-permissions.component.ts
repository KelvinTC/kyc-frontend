import {
  Component,
  OnInit,
  ChangeDetectorRef,
  AfterViewChecked,
  OnDestroy,
  Input,
  EventEmitter,
  Output,
} from '@angular/core';
import { GroupPermissionsFacade } from '@kyc/user-management/group-permissions/data-access';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { GroupsEntity } from '@kyc/user-management/groups/data-access';

@Component({
  selector: 'kyc-add-permissions',
  templateUrl: './add-permissions.component.html',
  styleUrls: ['./add-permissions.component.scss'],
})
export class AddPermissionsComponent
  implements OnInit, OnDestroy, AfterViewChecked
{
  @Input() selectedGroup: GroupsEntity;
  @Output() closeModal = new EventEmitter();
  subscription: Subscription = new Subscription();

  constructor(
    public groupPermissionsFacade: GroupPermissionsFacade,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.groupPermissionsFacade.getAdminUnassignedGroupPermissions(
      this.selectedGroup.id.toString()
    );
    this.cdr.detectChanges();
  }

  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  onSubmit(permissionIds: number[]) {
    this.groupPermissionsFacade.createGroupPermissions(
      this.selectedGroup.id.toString(),
      permissionIds
    );
    this.subscription = this.groupPermissionsFacade.loaded$.subscribe((res) => {
      if (res) {
        this.closeModal.emit(true);
      }
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
