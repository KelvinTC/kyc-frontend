import {
  Component,
  ChangeDetectionStrategy,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { PermissionsEntity } from '@kyc/user-management/permissions/data-access';

@Component({
  selector: 'kyc-permissions-list-ui',
  templateUrl: './permissions-list-ui.component.html',
  styleUrls: ['./permissions-list-ui.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PermissionsListUiComponent {
  @Input() permissionsList: PermissionsEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<PermissionsEntity>();

}
