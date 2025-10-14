import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  Input,
} from '@angular/core';
import { Observable } from 'rxjs';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { PasswordPolicyEntity } from '@kyc/user-management/password-policy/data-access';
import { CustomValidators } from '../custom-validators';

@Component({
  selector: 'kyc-password-form-ui',
  templateUrl: './password-form-ui.component.html',
  styleUrls: ['./password-form-ui.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordFormUiComponent implements OnInit {
  @Input() btnState$: Observable<ClrLoadingState>;
  @Input() passwordPolicy: PasswordPolicyEntity;
  @Input() passwordExpired: boolean;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public passwordForm: FormGroup;
  public opened = true;
  public ambiguousCharacters = `( { } [ ] ( ) / \\ ' " \` ~ , ; : . < > )`;
  public showGuidelines: boolean;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.createUserForm();
  }

  private createUserForm() {
    return (this.passwordForm = this.formBuilder.group(
      {
        oldPassword: ['', Validators.required],
        newPassword: [
          '',
          [
            Validators.required,

            Validators.required,
            Validators.minLength(this.passwordPolicy?.minimumLength),
            CustomValidators.patternValidator(/[a-z]/, {
              hasSmallCase: this.passwordPolicy?.shouldIncludeLowercaseCharacters,
            }),
            CustomValidators.patternValidator(/[A-Z]/, {
              hasCapitalCase: this.passwordPolicy?.shouldIncludeUppercaseCharacters,
            }),
            CustomValidators.patternValidator(/\d/, {
              hasNumber: this.passwordPolicy?.shouldIncludeNumber,
            }),
            CustomValidators.patternValidator(/[!@#$%^&*(),.?":{}|<>]/, {
              hasSpecialCharacters: this.passwordPolicy?.shouldIncludeSymbols,
            })
          ],
        ],
        confirmNewPassword: ['', Validators.required],
      },
      { validator: CustomValidators.passwordMatchValidator }
    ));
  }

  get passwordControl() {
    return this.passwordForm?.get('newPassword');
  }

  onPasswordChange(passwordValue: string, flag: boolean){
    this.passwordForm.get('newPassword').updateValueAndValidity;
    this.showGuidelines = flag;
    this.passwordForm.get('newPassword').valid ? this.showGuidelines = false : null
    
  }


}
