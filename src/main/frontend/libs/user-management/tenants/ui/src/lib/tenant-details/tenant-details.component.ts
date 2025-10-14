import {
  Component,
  Input,
} from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { TenantsEntity } from '@kyc/user-management/tenants/data-access';

@Component({
  selector: 'kyc-tenant-details',
  templateUrl: './tenant-details.component.html',
  styleUrls: ['./tenant-details.component.scss']
})
export class TenantDetailsComponent {
  @Input() tenant: TenantsEntity;
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['clientId', 'id', 'clientSecret'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
