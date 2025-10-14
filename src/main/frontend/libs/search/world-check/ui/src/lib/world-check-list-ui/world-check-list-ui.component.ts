import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { WorldCheckEntity } from '@kyc/search/world-check/data-access';

@Component({
  selector: 'kyc-world-check-list-ui',
  templateUrl: './world-check-list-ui.component.html',
  styleUrls: ['./world-check-list-ui.component.scss']
})
export class WorldCheckListUiComponent {
  @Input() worldCheckList: WorldCheckEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<WorldCheckEntity>();
  @Output() viewSelected = new EventEmitter<WorldCheckEntity>();
  @Output() activateOngoingScreening = new EventEmitter<WorldCheckEntity>();
  @Output() disableOngoingScreening = new EventEmitter<WorldCheckEntity>();
  @Output() downloadSelected = new EventEmitter<WorldCheckEntity>();

}
