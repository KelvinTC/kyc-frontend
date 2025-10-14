import {
  Component,
  ChangeDetectionStrategy,
  Input,
} from '@angular/core';
import { AuditsEntity } from '@kyc/audit-trail/data-access';

@Component({
  selector: 'kyc-audits-details',
  templateUrl: './audits-details.component.html',
  styleUrls: ['./audits-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditsDetailsComponent {
  @Input() audit: AuditsEntity;


}
