import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { Countries } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-world-check-form',
  templateUrl: './world-check-form.component.html',
  styleUrls: ['./world-check-form.component.scss']
})
export class WorldCheckFormComponent implements OnInit {
  @Input() title: string;
  @Input() countriesList: Countries;
  @Input() gendersList: string[];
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
      gender: new FormControl(''),
      dateOfBirth: new FormControl(''),
      searchType: new FormControl('INDIVIDUAL'),
    });
  }

}