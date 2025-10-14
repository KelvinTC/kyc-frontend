import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { SalariesEntity } from '@kyc/fcb/parameters/salaries/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-salary-form',
  templateUrl: './salary-form.component.html',
  styleUrls: ['./salary-form.component.scss']
})
export class SalaryFormComponent implements OnInit {
  @Input() entity: SalariesEntity;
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
