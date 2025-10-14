import { Component, EventEmitter, Input, Output } from '@angular/core';
import { WcResult } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-world-check-result-details',
  templateUrl: './world-check-result-details.component.html',
  styleUrls: ['./world-check-result-details.component.scss']
})
export class WorldCheckResultDetailsComponent {
  @Input() placeholderMessage: string;
  @Input() worldCheckResult: WcResult;
  @Output() resolveSelected = new EventEmitter<WcResult>();
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['tenantId', 'id', 'version', 'wcResult', 'caseSystemId', 'groupId','caseScreeningState','events', 'countryLinks','resultReview','modifier','creator','caseId'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
