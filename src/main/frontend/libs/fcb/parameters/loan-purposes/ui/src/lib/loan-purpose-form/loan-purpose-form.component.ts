import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { LoanPurposesEntity } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-loan-purpose-form',
  templateUrl: './loan-purpose-form.component.html',
  styleUrls: ['./loan-purpose-form.component.scss']
})
export class LoanPurposeFormComponent implements OnInit {
  @Input() entity: LoanPurposesEntity;
  @Input() title: string;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public entityForm: FormGroup;
  public opened = true;


  ngOnInit(): void {
    this.createForm();
    if (this.entity) {
      this.entityForm.patchValue(this.entity);
    }
  }

  public createForm() {
    this.entityForm = new FormGroup({
      id: new FormControl(''),
      value: new FormControl(''),
      code: new FormControl(''),
    });
  }

}
