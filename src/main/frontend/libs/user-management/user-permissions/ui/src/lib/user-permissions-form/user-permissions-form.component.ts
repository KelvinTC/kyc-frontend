import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Observable } from 'rxjs';
import { ClrLoadingState } from '@clr/angular';

@Component({
  selector: 'kyc-user-permissions-form',
  templateUrl: './user-permissions-form.component.html',
  styleUrls: ['./user-permissions-form.component.scss']
})
export class UserPermissionsFormComponent {
  @Input() btnState$: Observable<ClrLoadingState>;
  @Input() unassignedPermissions = [];
  @Input() title: string;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public selectedPermissionsToAssign: string[] = [];
  public selectedPermissionsToRemove: string[] = [];
  public permissionsToAssign = [];
  public opened = true;
  
  public assignSelected() {
    this.permissionsToAssign = this.permissionsToAssign.concat(
      this.selectedPermissionsToAssign
    );
    this.unassignedPermissions = this.unassignedPermissions.filter(
      (permission) => !this.permissionsToAssign.includes(permission)
    );
    this.selectedPermissionsToAssign = [];
  }

  public assignAll() {
    this.permissionsToAssign = this.permissionsToAssign.concat(
      this.unassignedPermissions
    );
    this.unassignedPermissions = [];
    this.selectedPermissionsToAssign = [];
  }

  public removeSelected() {
    this.unassignedPermissions = this.unassignedPermissions.concat(
      this.selectedPermissionsToRemove
    );
    this.permissionsToAssign = this.permissionsToAssign.filter(
      (permission) => !this.unassignedPermissions.includes(permission)
    );
    this.selectedPermissionsToRemove = [];
  }

  public removeAll() {
    this.unassignedPermissions = this.unassignedPermissions.concat(
      this.permissionsToAssign
    );
    this.permissionsToAssign = [];
    this.selectedPermissionsToAssign = [];
  }

  public onSubmit() {
    this.formValue.emit(
      this.permissionsToAssign.map((permission) => permission.id)
    );
  }

}

