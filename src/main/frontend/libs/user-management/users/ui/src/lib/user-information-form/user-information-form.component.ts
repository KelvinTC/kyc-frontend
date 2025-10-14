import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { UsersEntity } from '@kyc/user-management/users/data-access';
import { Observable } from 'rxjs';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'kyc-user-information-form',
  templateUrl: './user-information-form.component.html',
  styleUrls: ['./user-information-form.component.scss']
})
export class UserInformationFormComponent implements OnInit {
  @Input() user: UsersEntity;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() updatePassword = new EventEmitter();
  public userForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
    if (this.user) {
      this.userForm.patchValue(this.user);
    }
  }

  public createForm() {
    this.userForm = this.formBuilder.group({
      email:  [{ value: '', disabled: true }],
      fullName:  [{ value: '', disabled: true }],
      mobile:  [{ value: '', disabled: true }],
      username: [{ value: '', disabled: true }],
      branch: [{ value: '', disabled: true }],
    });
  }
}
