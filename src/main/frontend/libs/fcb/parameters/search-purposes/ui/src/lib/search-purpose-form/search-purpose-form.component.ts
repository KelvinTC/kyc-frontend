import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { SearchPurposesEntity } from '@kyc/fcb/parameters/search-purposes/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-search-purpose-form',
  templateUrl: './search-purpose-form.component.html',
  styleUrls: ['./search-purpose-form.component.scss']
})
export class SearchPurposeFormComponent implements OnInit {
  @Input() entity: SearchPurposesEntity;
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
      description: new FormControl(''),
    });
  }

}
