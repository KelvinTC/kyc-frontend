import { Component, Input, OnInit } from '@angular/core';
import { FcbEntity } from '@kyc/search/fcb/data-access';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-fcb-list-detail-view',
  templateUrl: './fcb-list-detail-view.component.html',
  styleUrls: ['./fcb-list-detail-view.component.scss']
})
export class FcbListDetailViewComponent {
  @Input() fcb: FcbEntity;
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['tenantId', 'id'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
