import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { Reason, Result, Risk, Status, Toolkit, WorldCheckEntity } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';


@Component({
  selector: 'kyc-resolve-result-form',
  templateUrl: './resolve-result-form.component.html',
  styleUrls: ['./resolve-result-form.component.scss']
})
export class ResolveResultFormComponent implements OnInit {
  @Input() worldCheck: WorldCheckEntity;
  @Input() title: string;
  @Input() caseResult: Result;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Input() toolkit: Toolkit;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public worldCheckForm: FormGroup;
  public formatText =  Utilities.decamelize;
  public requestForm: FormGroup;
  public opened = true;

  constructor(private _fb: FormBuilder) {
    this.requestForm = _fb.group({
      statusId: ['', Validators.required],
      riskId: ['', Validators.required],
      reasonId: ['', Validators.required],
      resolutionRemark: ['', Validators.required],
      resultIds: ['', Validators.required],
    });
    this.worldCheckForm = _fb.group({
      caseSystemId: ['', [Validators.required]],
      request: _fb.group({
        statusId:  ['', Validators.required],
        riskId:  ['', Validators.required],
        reasonId:  ['', Validators.required],
        resolutionRemark:  ['', Validators.required],
        resultIds:  ['', Validators.required],
      })
    });
  }

  ngOnInit(): void {
    this.requestForm.get('resultIds').patchValue([this.caseResult.resultId]);
    this.worldCheckForm
      .get('caseSystemId')
      .patchValue(this.worldCheck.caseSystemId);
  }



  public createForm() {
    this.worldCheckForm = new FormGroup({
      request: new FormGroup({
        statusId: new FormControl(''),
        riskId: new FormControl(''),
        reasonId: new FormControl(''),
        resultId: new FormControl(''),
        resolutionRemark: new FormControl(''),
      }),
      caseSystemId: new FormControl(''),
    });
  }
  
  submit(){
    this.worldCheckForm.get('request').patchValue(this.requestForm.value);
    this.formValue.emit(this.worldCheckForm.value);
  }

}
