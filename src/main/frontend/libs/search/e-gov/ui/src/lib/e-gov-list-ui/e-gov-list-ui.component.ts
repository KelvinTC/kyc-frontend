import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { EGovEntity } from '@kyc/search/e-gov/data-access';

@Component({
  selector: 'kyc-e-gov-list-ui',
  templateUrl: './e-gov-list-ui.component.html',
  styleUrls: ['./e-gov-list-ui.component.scss']
})
export class EGovListUiComponent  {
  @Input() eGovList: EGovEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<EGovEntity>();


}
