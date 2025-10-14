import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { FcbEntity } from '@kyc/search/fcb/data-access';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-fcb-result',
  templateUrl: './fcb-result.component.html',
  styleUrls: ['./fcb-result.component.scss']
})
export class FcbResultComponent {
  @Input() fcb: FcbEntity;
  @Input() title: string;
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public opened = true;



}
