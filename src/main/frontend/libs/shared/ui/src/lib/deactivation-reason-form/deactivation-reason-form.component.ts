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
  selector: 'kyc-deactivation-reason-form',
  templateUrl: './deactivation-reason-form.component.html',
  styleUrls: ['./deactivation-reason-form.component.scss']
})
export class DeactivationReasonFormComponent {
  @Input() btnState$: Observable<ClrLoadingState>;
  @Output() proceed = new EventEmitter<string>();
  @Output() closeModal = new EventEmitter();
  public opened = true;
  public reasonForDeactivation = '';

}
