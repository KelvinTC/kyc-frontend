import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { PassportCheckEntity } from '@kyc/search/passport-check/data-access';
import { Result } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';

@Component({
  selector: 'kyc-passport-check-details',
  templateUrl: './passport-check-details.component.html',
  styleUrls: ['./passport-check-details.component.scss']
})
export class PassportCheckDetailsComponent {
  @Input() title: string;
  @Input() placeholderMessage: string;
  @Input() passportCheck: PassportCheckEntity;
  @Output() closeModal = new EventEmitter();
  public opened = true;
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['tenantId', 'id', 'version', 'content','createdBy','createdDate','lastModifiedBy','lastModifiedDate'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
