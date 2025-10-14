import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { Countries } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-passport-check-form',
  templateUrl: './passport-check-form.component.html',
  styleUrls: ['./passport-check-form.component.scss']
})
export class PassportCheckFormComponent implements OnInit {
  @Input() title: string;
  @Input() countriesList: Countries;
  @Input() gendersList: string[];
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public formatText = Utilities.decamelize;
  public passportCheckForm: FormGroup;
  public formOne: FormGroup;
  public opened = true;

  ngOnInit(): void {
    this.createForm();
  }

  public createForm() {
    this.passportCheckForm = new FormGroup({
      givenName: new FormControl('',Validators.required),
      lastName: new FormControl('',Validators.required),
      gender: new FormControl('',Validators.required),
      dateOfBirth: new FormControl('',Validators.required),
      issuingState: new FormControl('',Validators.required),
      nationality: new FormControl('',Validators.required),
      identificationNumber: new FormControl('',Validators.required),
      dateOfExpiry: new FormControl('',Validators.required),
      documentType: new FormControl('PASSPORT'),
    });

    this.formOne = new FormGroup({
      givenName: new FormControl('',Validators.required),
      lastName: new FormControl('',Validators.required),
      gender: new FormControl('',Validators.required),
      dateOfBirth: new FormControl('',Validators.required),
      issuingState: new FormControl('',Validators.required),
      nationality: new FormControl('',Validators.required),
      identificationNumber: new FormControl('',Validators.required),
      dateOfExpiry: new FormControl('',Validators.required),
      documentType: new FormControl('PASSPORT'),
    });

  }

  submit(){
    const dob = this.passportCheckForm.get('dateOfBirth').value
    const ndob = dob.split("/").reverse().join("-");
    const expDate = this.passportCheckForm.get('dateOfExpiry').value
    const nexpDate = expDate.split("/").reverse().join("-");
    this.formOne.patchValue(this.passportCheckForm.value);
    this.formOne.get('dateOfBirth').patchValue(ndob)
    this.formOne.get('dateOfExpiry').patchValue(nexpDate);
    this.formValue.emit(this.formOne.value)

  }

}
