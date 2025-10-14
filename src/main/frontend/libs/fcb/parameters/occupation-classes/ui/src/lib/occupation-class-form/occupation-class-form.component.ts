import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { OccupationClassesEntity } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-occupation-class-form',
  templateUrl: './occupation-class-form.component.html',
  styleUrls: ['./occupation-class-form.component.scss']
})
export class OccupationClassFormComponent implements OnInit {
  @Input() entity: OccupationClassesEntity;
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
