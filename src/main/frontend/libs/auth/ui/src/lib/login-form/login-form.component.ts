import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ClrLoadingState } from '@clr/angular';

@Component({
  selector: 'kyc-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss']
})
export class LoginFormComponent implements OnInit {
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
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    });
  }

  onSubmit() {
    localStorage.setItem('username',this.loginForm.get('username').value)
    if(this.loginForm.valid){
      this.childSubmit.emit(this.loginForm.value);
    }
  }

}
