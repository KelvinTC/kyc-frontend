import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { LoanPurposesEntity } from '@kyc/fcb/parameters/loan-purposes/data-access';

@Component({
  selector: 'kyc-loan-purposes-list-ui',
  templateUrl: './loan-purposes-list-ui.component.html',
  styleUrls: ['./loan-purposes-list-ui.component.scss']
})
export class LoanPurposesListUiComponent  {
  @Input() entitiesList: LoanPurposesEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<LoanPurposesEntity>();
  @Output() deleteSelected = new EventEmitter<LoanPurposesEntity>();
 
}
