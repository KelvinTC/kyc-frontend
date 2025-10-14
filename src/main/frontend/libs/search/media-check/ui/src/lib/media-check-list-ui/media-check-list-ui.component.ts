import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { ArticleSummary, MediaCheckEntity } from '@kyc/search/media-check/data-access';

@Component({
  selector: 'kyc-media-check-list-ui',
  templateUrl: './media-check-list-ui.component.html',
  styleUrls: ['./media-check-list-ui.component.scss']
})
export class MediaCheckListUiComponent {
  @Input() mediaCheckList: MediaCheckEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() viewSelected = new EventEmitter<ArticleSummary>();
}
