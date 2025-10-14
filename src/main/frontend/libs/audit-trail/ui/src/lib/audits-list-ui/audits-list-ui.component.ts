import {
  Component,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { AuditsEntity } from '@kyc/audit-trail/data-access';

@Component({
  selector: 'kyc-audits-list-ui',
  templateUrl: './audits-list-ui.component.html',
  styleUrls: ['./audits-list-ui.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditsListUiComponent {
  @Input() auditsList: AuditsEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<AuditsEntity>();

}
