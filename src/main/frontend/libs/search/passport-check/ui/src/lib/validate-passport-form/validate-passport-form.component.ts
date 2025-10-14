import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { Countries } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-validate-passport-form',
  templateUrl: './validate-passport-form.component.html',
  styleUrls: ['./validate-passport-form.component.scss']
})
export class ValidatePassportFormComponent implements OnInit {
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
      valid: new FormControl('',Validators.required),
    });


  }


}
