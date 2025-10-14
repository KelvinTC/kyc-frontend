import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';

@Component({
  selector: 'kyc-forgot-password-form',
  templateUrl: './forgot-password-form.component.html',
  styleUrls: ['./forgot-password-form.component.scss']
})
export class ForgotPasswordFormComponent implements OnInit {
  @Input()
  errorMessage!: Error;
  @Input()
  btnState$!: ClrLoadingState | null;
  @Output() childSubmit: EventEmitter<any> = new EventEmitter<any>();
  public loginForm!: FormGroup;

  ngOnInit() {
    this.createLoginForm();
  }


  private createLoginForm() {
    this.loginForm = new FormGroup({
      email: new FormControl('', Validators.required),
    });
  }

  onSubmit() {
    if(this.loginForm.valid){
      this.childSubmit.emit(this.loginForm.get('email').value);
    }
  }
}
