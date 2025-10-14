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

@Component({
  selector: 'kyc-action-confirmation-form',
  templateUrl: './action-confirmation-form.component.html',
  styleUrls: ['./action-confirmation-form.component.scss']
})
export class ActionConfirmationFormComponent {
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() proceed = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  public opened = true;



}
