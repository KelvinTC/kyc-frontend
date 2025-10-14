import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import { Observable } from 'rxjs';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormBuilder } from '@angular/forms';
import { PasswordPolicyEntity } from '@kyc/user-management/password-policy/data-access';

@Component({
  selector: 'kyc-password-policy-form',
  templateUrl: './password-policy-form.component.html',
  styleUrls: ['./password-policy-form.component.scss']
})
export class PasswordPolicyFormComponent implements OnInit, OnChanges {
  @Input() passwordPolicy: PasswordPolicyEntity;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  public passwordPolicyForm: FormGroup;
  public promptConfirmation: boolean;
  public ambiguousCharacters = `( { } [ ] ( ) / \\ ' " \` ~ , ; : . < > )`;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
    if (this.passwordPolicy) {
      this.passwordPolicyForm.patchValue(this.passwordPolicy);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.passwordPolicy.currentValue) {
      this.passwordPolicyForm.patchValue(this.passwordPolicy);
    }
  }

  public createForm() {
    this.passwordPolicyForm = this.formBuilder.group({
      expiryPeriodInDays: '',
      minimumLength: '',
      shouldExcludeAmbiguousCharacters: '',
      shouldIncludeLowercaseCharacters: '',
      shouldIncludeNumber: '',
      shouldIncludeSymbols: '',
      shouldIncludeUppercaseCharacters: '',
    });
  }

  onSubmit() {
    this.promptConfirmation = false;
    this.passwordPolicyForm.get('shouldExcludeAmbiguousCharacters').patchValue(!this.passwordPolicyForm.get('shouldIncludeSymbols'))
    this.formValue.emit(this.passwordPolicyForm.value);
  }

}
