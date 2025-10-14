import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { PropertyDensitiesEntity } from '@kyc/fcb/parameters/property-densities/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-property-density-form',
  templateUrl: './property-density-form.component.html',
  styleUrls: ['./property-density-form.component.scss']
})
export class PropertyDensityFormComponent implements OnInit {
  @Input() entity: PropertyDensitiesEntity;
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
