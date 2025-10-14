import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { Countries } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-world-check-corporate-form',
  templateUrl: './world-check-corporate-form.component.html',
  styleUrls: ['./world-check-corporate-form.component.scss']
})
export class WorldCheckCorporateFormComponent implements OnInit {
  @Input() title: string;
  @Input() countriesList: Countries;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public formatText = Utilities.decamelize;
  public worldCheckForm: FormGroup;
  public opened = true;

  ngOnInit(): void {
    this.createForm();
  }

  public createForm() {
    this.worldCheckForm = new FormGroup({
      nationality: new FormControl(''),
      fullName: new FormControl(''),
      searchType: new FormControl('ORGANISATION'),
      // nationality: new FormControl(''),
      // fullname: new FormControl(''),
      // gender: new FormControl(''),
      // dateOfBirth: new FormControl(''),
    });
  }

}
