import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Result, WorldCheckEntity } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-world-check-details',
  templateUrl: './world-check-details.component.html',
  styleUrls: ['./world-check-details.component.scss']
})
export class WorldCheckDetailsComponent {
  @Input() placeholderMessage: string;
  @Input() worldCheck: WorldCheckEntity;
  @Output() resolveSelected = new EventEmitter<Result>();
  @Output() viewSelected = new EventEmitter<Result>();
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['tenantId', 'id', 'version', 'wcResult', 'caseSystemId', 'groupId','caseScreeningState','events', 'countryLinks','resultReview','modifier','creator','caseId'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }




}
