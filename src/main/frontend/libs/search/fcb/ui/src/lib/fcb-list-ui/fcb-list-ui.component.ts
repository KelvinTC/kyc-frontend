import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { FcbEntity } from '@kyc/search/fcb/data-access';

@Component({
  selector: 'kyc-fcb-list-ui',
  templateUrl: './fcb-list-ui.component.html',
  styleUrls: ['./fcb-list-ui.component.scss']
})
export class FcbListUiComponent {
  @Input() fcbList: FcbEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<FcbEntity>();
  @Output() viewSelected = new EventEmitter<FcbEntity>();

}
