import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { EmployerIndustriesEntity } from '@kyc/fcb/parameters/employer-industries/data-access';
import { LoanPurposesEntity } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { NationalitiesEntity } from '@kyc/fcb/parameters/nationalities/data-access';
import { OccupationClassesEntity } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { PropertyDensitiesEntity } from '@kyc/fcb/parameters/property-densities/data-access';
import { PropertyOwnershipsEntity } from '@kyc/fcb/parameters/property-ownerships/data-access';
import { SalariesEntity } from '@kyc/fcb/parameters/salaries/data-access';
import { SearchPurposesEntity } from '@kyc/fcb/parameters/search-purposes/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-fcb-form',
  templateUrl: './fcb-form.component.html',
  styleUrls: ['./fcb-form.component.scss'],
})
export class FcbFormComponent implements OnInit {
  @Input() title: string;
  @Input() employerIndustriesList: EmployerIndustriesEntity[];
  @Input() loanPurposesList: LoanPurposesEntity[];
  @Input() occupationClassesList: OccupationClassesEntity[];
  @Input() propertyDensitiesList: PropertyDensitiesEntity[];
  @Input() propertyOwnershipsList: PropertyOwnershipsEntity[];
  @Input() salariesList: SalariesEntity[];
  @Input() nationalitiesList: NationalitiesEntity[];
  @Input() searchPurposesList: SearchPurposesEntity[];
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public fcbForm: FormGroup;
  public opened = true;
  model: any;
  pageOneForm: FormGroup;
  pageTwoForm: FormGroup;
  pageThreeForm: FormGroup;
  maritalStatuses = [
    { code: 'S', value: 'Single' },
    { code: 'M', value: 'Married' },
    { code: 'D', value: 'Divorced' },
    { code: 'W', value: 'Widowed' },
  ];

  genders = [
    { code: 'M', value: 'Male' },
    { code: 'F', value: 'Female' },
  ];

  constructor(private _fb: FormBuilder) {
    this.pageOneForm = _fb.group({
      search_purpose: ['', Validators.required],
      names: ['', Validators.required],
      surname: ['', Validators.required],
      dob: ['', Validators.required],
      nationality: ['', Validators.required],
      national_id: [''],
      passport: [''],
      drivers_licence: [''],
      gender: ['', Validators.required],
      married: ['', Validators.required],
    });
    this.pageTwoForm = _fb.group({
      streetno: ['', Validators.required],
      streetname: [''],
      suburb: ['', Validators.required],
      building: [''],
      city: ['', Validators.required],
      property_density: ['', Validators.required],
      property_status: ['', Validators.required],
      telephone: ['', Validators.required],
      mobile: ['', Validators.required],
      ind_email: ['', Validators.email],
    });
    this.pageThreeForm = _fb.group({
      occupation_class: ['', Validators.required],
      employer: [''],
      employer_industry: [''],
      loan_purpose: [''],
      loan_amount: [''],
      salary_band: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.createForm();
  }

  public createForm() {
    this.fcbForm = new FormGroup({
      id: new FormControl(''),
      dob: new FormControl('', Validators.required),
      names: new FormControl('', Validators.required),
      surname: new FormControl('', Validators.required),
      national_id: new FormControl(''),
      gender: new FormControl('', Validators.required),
      search_purpose: new FormControl('', Validators.required),
      email: new FormControl('sadsadsad'),
      password: new FormControl('sadsadsad'),
      drivers_licence: new FormControl(''),
      passport: new FormControl(''),
      married: new FormControl('', Validators.required),
      nationality: new FormControl('', Validators.required),
      streetno: new FormControl('', Validators.required),
      streetname: new FormControl(''),
      building: new FormControl(''),
      suburb: new FormControl('', Validators.required),
      pbag: new FormControl(''),
      city: new FormControl('', Validators.required),
      telephone: new FormControl(''),
      mobile: new FormControl('', Validators.required),
      ind_email: new FormControl(''),
      property_density: new FormControl('', Validators.required),
      property_status: new FormControl('', Validators.required),
      occupation_class: new FormControl('', Validators.required),
      employer: new FormControl(''),
      employer_industry: new FormControl(''),
      salary_band: new FormControl('', Validators.required),
      loan_purpose: new FormControl(''),
      loan_amount: new FormControl(''),
    });
  }

  public submit(){
    this.fcbForm.patchValue(this.pageOneForm.value);
    this.fcbForm.patchValue(this.pageTwoForm.value);
    this.fcbForm.patchValue(this.pageThreeForm.value);
    this.formValue.emit(this.fcbForm.value);
  }
}
