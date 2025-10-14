
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ClrLoadingState } from '@clr/angular';

@Component({
  selector: 'kyc-otp-form',
  templateUrl: './otp-form.component.html',
  styleUrls: ['./otp-form.component.scss']
})
export class OtpFormComponent implements OnInit {
  @Input()
  errorMessage!: Error;
  @Input()
  btnState$!: ClrLoadingState | null;
  @Output() childSubmit: EventEmitter<any> = new EventEmitter<any>();
  public otpForm!: FormGroup;


  
  constructor(
    private fb: FormBuilder,
        private router: Router,
        private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createOtpForm();
  }

  private createOtpForm() {
    this.otpForm = new FormGroup({
      code: new FormControl('', Validators.required),
      username: new FormControl(localStorage.getItem('username'), Validators.required),
    })
  }

  onSubmit(): void {
    this.childSubmit.emit(this.otpForm.value);
  }

}
