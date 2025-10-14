import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { PassportCheckEntity } from '@kyc/search/passport-check/data-access';

@Component({
  selector: 'kyc-passport-check-list-ui',
  templateUrl: './passport-check-list-ui.component.html',
  styleUrls: ['./passport-check-list-ui.component.scss']
})
export class PassportCheckListUiComponent {
  @Input() passportCheckList: PassportCheckEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() viewSelected = new EventEmitter<PassportCheckEntity>();
  @Output() printSelected = new EventEmitter<PassportCheckEntity>();
  @Output() downloadSelected = new EventEmitter<PassportCheckEntity>();
  @Output() validateSelected = new EventEmitter<PassportCheckEntity>();
}
