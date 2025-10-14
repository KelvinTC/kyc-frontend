import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { NationalitiesEntity } from '@kyc/fcb/parameters/nationalities/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-nationality-form',
  templateUrl: './nationality-form.component.html',
  styleUrls: ['./nationality-form.component.scss']
})
export class NationalityFormComponent implements OnInit {
  @Input() entity: NationalitiesEntity;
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
