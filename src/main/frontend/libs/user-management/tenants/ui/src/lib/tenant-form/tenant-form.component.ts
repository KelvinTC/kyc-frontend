import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { TenantsEntity } from '@kyc/user-management/tenants/data-access';
import { Observable } from 'rxjs';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-tenant-form',
  templateUrl: './tenant-form.component.html',
  styleUrls: ['./tenant-form.component.scss']
})
export class TenantFormComponent implements OnInit {
  @Input()
  tenant!: TenantsEntity;
  @Input()
  btnState$!: Observable<ClrLoadingState>;
  @Input()
  title!: string;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public tenantForm!: FormGroup;
  public opened = true;
  public formatText = Utilities.decamelize;

  constructor(
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.createForm();
    if (this.tenant) {
      this.tenantForm.patchValue(this.tenant);
      // this.tenantForm.get('groupId')?.disable();
      // this.tenantForm.get('tenantname')?.disable();
    }
  }

  public createForm() {
    this.tenantForm = this.formBuilder.group({
      branchCode: ['', Validators.required],
      branchName: ['', Validators.required],
    });
  }

}
