import {
  Component,
  Input,
} from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { UsersEntity } from '@kyc/user-management/users/data-access';

@Component({
  selector: 'kyc-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent {
  @Input() user: UsersEntity;
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['clientId', 'id', 'clientSecret'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
