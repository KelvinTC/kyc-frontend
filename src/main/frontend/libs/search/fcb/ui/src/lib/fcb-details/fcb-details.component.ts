import { Component, Input, OnInit } from '@angular/core';
import { FcbEntity } from '@kyc/search/fcb/data-access';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-fcb-details',
  templateUrl: './fcb-details.component.html',
  styleUrls: ['./fcb-details.component.scss']
})
export class FcbDetailsComponent {
  @Input() fcb: FcbEntity;
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['tenantId', 'id', 'addresses','directorships','exposures','searches','individual','report','User','active','inactive'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
