import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import {
  PermissionsFacade,
  PermissionsEntity,
} from '@kyc/user-management/permissions/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-update-permission',
  templateUrl: './update-permission.component.html',
  styleUrls: ['./update-permission.component.scss']
})
export class UpdatePermissionComponent implements OnInit, OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() permission: PermissionsEntity;
  public permissionsLoadedSubscription = new Subscription();

  constructor(public permissionsFacade: PermissionsFacade) {}

  ngOnInit(): void {
    this.permissionsFacade.getAllPermissions();
  }

  onSubmit(permission: PermissionsEntity) {
    this.permissionsFacade.updatePermission(this.permission.id,permission);
    this.permissionsLoadedSubscription = this.permissionsFacade.loaded$.subscribe(
      (res) => (res ? this.closeModal.emit(true) : null)
    );
  }

  ngOnDestroy() {
    this.permissionsLoadedSubscription.unsubscribe();
  }

}
