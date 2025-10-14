import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { GroupsEntity } from '@kyc/user-management/groups/data-access';
// import { CountriesEntity } from '@kyc/parameters/countries/data-access';
import { Roles, UsersEntity } from '@kyc/user-management/users/data-access';
import { Observable } from 'rxjs';
import { Utilities } from '@kyc/shared/utils';
import { TenantsEntity } from '@kyc/user-management/tenants/data-access';

@Component({
  selector: 'kyc-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  @Input()
  user!: UsersEntity;
  @Input()
  btnState$!: Observable<ClrLoadingState>;
  @Input()
  title!: string;
  @Input()
  allBranches$!: Observable<TenantsEntity[]>;
  @Input()
  allRoles$!: Observable<Roles[]>;
  @Input()
  allGenders$!: Observable<string[]>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public userForm!: FormGroup;
  public opened = true;
  public formatText = Utilities.decamelize;

  constructor(
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.createForm();
    if (this.user) {
      this.userForm.patchValue(this.user);
      this.userForm.get('branchCode').patchValue(this.user.branchCode);
      this.userForm.get('roles').patchValue(this.user.roles[0].id)
      // this.userForm.get('groupId')?.disable();
      // this.userForm.get('username')?.disable();
    }
  }

  public createForm() {
    this.userForm = this.formBuilder.group({
      email: [
        '',
        [
          Validators.required,
          Validators.email,
        ],
      ],
      name: ['', Validators.required],
      mobile: ['', Validators.required],
      username: ['', Validators.required],
      branchCode: ['', Validators.required],
      roles: ['', Validators.required],
    });
  }



}
