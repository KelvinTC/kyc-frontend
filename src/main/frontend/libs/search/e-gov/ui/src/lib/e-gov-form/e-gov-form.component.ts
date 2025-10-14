import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { EGovEntity } from '@kyc/search/e-gov/data-access';

@Component({
  selector: 'kyc-e-gov-form',
  templateUrl: './e-gov-form.component.html',
  styleUrls: ['./e-gov-form.component.scss']
})
export class EGovFormComponent implements OnInit {
  @Input() eGov: EGovEntity;
  @Input() title: string;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public eGovForm: FormGroup;
  public opened = true;

  ngOnInit(): void {
    this.createForm();
    if (this.eGov) {
      this.eGovForm.patchValue(this.eGov);
    }
  }

  public createForm() {
    this.eGovForm = new FormGroup({
      id: new FormControl(''),
      personNo: new FormControl('',Validators.required),
    });
  }

}