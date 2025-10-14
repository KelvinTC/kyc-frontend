import {
  Component,
  OnInit,
  Output,
  EventEmitter,
  Input,
} from '@angular/core';
import { Observable } from 'rxjs';
import { ClrLoadingState } from '@clr/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'kyc-deactivate-tenant-form',
  templateUrl: './deactivate-tenant-form.component.html',
  styleUrls: ['./deactivate-tenant-form.component.scss']
})
export class DeactivateTenantFormComponent implements OnInit {
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() proceed = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public opened = true;
  public deactivationForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.createForm();
  }

  public createForm() {
    this.deactivationForm = this.formBuilder.group({
      reasonForDeactivation: ['', Validators.required],
    });
  }

}
