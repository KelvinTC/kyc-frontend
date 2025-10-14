import { Component, Input, OnInit } from '@angular/core';
import { EGovEntity } from '@kyc/search/e-gov/data-access';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-e-gov-details',
  templateUrl: './e-gov-details.component.html',
  styleUrls: ['./e-gov-details.component.scss']
})
export class EGovDetailsComponent {
  @Input() egovDetails: EGovEntity;
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['tenantId', 'id', 'version'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
