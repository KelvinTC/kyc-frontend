import { Component, Input } from '@angular/core';
import { Utilities } from '@kyc/shared/utils';
import { ArticleSummary, FullArticle, Result } from '@kyc/search/media-check/data-access';
@Component({
  selector: 'kyc-media-check-details',
  templateUrl: './media-check-details.component.html',
  styleUrls: ['./media-check-details.component.scss']
})
export class MediaCheckDetailsComponent {
  @Input() placeholderMessage: string;
  @Input() mediaCheck: FullArticle;
  public decamelize = Utilities.decamelize;
  public nonDisplayableFields = ['tenantId', 'id', 'version', 'wcResult', 'caseSystemId', 'groupId','caseScreeningState','events', 'countryLinks','resultReview','modifier','creator','caseId'];

  public isHide(field: string | undefined) {
    return this.nonDisplayableFields.some((element) => element === field);
  }

}
