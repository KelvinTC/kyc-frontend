import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { UsersEntity } from '@kyc/user-management/users/data-access';
import { Observable } from 'rxjs';
import { Utilities } from '@kyc/shared/utils';
import { TenantsEntity} from '@kyc/user-management/tenants/data-access';
import { GroupsEntity } from '@kyc/user-management/groups/data-access';
// import { CountriesEntity } from '@kyc/parameters/countries/data-access';

@Component({
  selector: 'kyc-admin-create-user-from',
  templateUrl: './admin-create-user-from.component.html',
  styleUrls: ['./admin-create-user-from.component.scss']
})
export class AdminCreateUserFromComponent implements OnInit {
  @Input() tenant!: TenantsEntity;
  @Input()
  user!: UsersEntity;
  @Input()
  btnState$!: Observable<ClrLoadingState>;
  @Input()
  title!: string;
  @Input()
  allGroups$!: Observable<GroupsEntity[]>;
  @Input()
  allGenders!: string[];
  @Input()
  allCountries$!: string[];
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
      this.userForm.get('groupId')?.disable();
      this.userForm.get('username')?.disable();
    }
  }

  public createForm() {
    this.userForm = this.formBuilder.group({
      email: [
        '',
        [
          Validators.required,
          Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
        ],
      ],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      gender: ['', Validators.required],
      nationalityCode: ['', Validators.required],
      groupId: ['', Validators.required],
    });
  }

}
