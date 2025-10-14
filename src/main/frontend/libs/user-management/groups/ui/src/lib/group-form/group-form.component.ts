import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { GroupsEntity } from '@kyc/user-management/groups/data-access';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormControl } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-group-form',
  templateUrl: './group-form.component.html',
  styleUrls: ['./group-form.component.scss']
})
export class GroupFormComponent implements OnInit {
  @Input() group: GroupsEntity;
  @Input() title: string;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public groupForm: FormGroup;
  public opened = true;


  ngOnInit(): void {
    this.createForm();
    if (this.group) {
      this.groupForm.patchValue(this.group);
    }
  }

  public createForm() {
    this.groupForm = new FormGroup({
      id: new FormControl(''),
      name: new FormControl(''),
      tenantId: new FormControl(''),
    });
  }

}
