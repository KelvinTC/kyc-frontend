import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';
import { Observable } from 'rxjs';
import { PermissionsEntity } from '@kyc/user-management/permissions/data-access';

@Component({
  selector: 'kyc-permissions-from',
  templateUrl: './permissions-from.component.html',
  styleUrls: ['./permissions-from.component.scss']
})
export class PermissionsFromComponent implements OnInit {
  @Input() permission: PermissionsEntity;
  @Input() title: string;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public permissionForm: FormGroup;
  public opened = true;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
    if (this.permission) {
      this.permissionForm.patchValue(this.permission);
    }
  }

  public createForm() {
    this.permissionForm = this.formBuilder.group({
      id: '',
      clientAccessible: '',
      description: '',
      name: { value: '', disabled: true },
    });
  }

}
