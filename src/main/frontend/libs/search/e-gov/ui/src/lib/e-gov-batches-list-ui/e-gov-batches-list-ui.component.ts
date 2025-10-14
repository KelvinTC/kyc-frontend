import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { EGovBatchesEntity } from '@kyc/search/e-gov/data-access';

@Component({
  selector: 'kyc-e-gov-batches-list-ui',
  templateUrl: './e-gov-batches-list-ui.component.html',
  styleUrls: ['./e-gov-batches-list-ui.component.scss']
})
export class EGovBatchesListUiComponent {
  @Input() eGovList: EGovBatchesEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<EGovBatchesEntity>();


}