import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { SalariesEntity } from '@kyc/fcb/parameters/salaries/data-access';

@Component({
  selector: 'kyc-salaries-list-ui',
  templateUrl: './salaries-list-ui.component.html',
  styleUrls: ['./salaries-list-ui.component.scss']
})
export class SalariesListUiComponent {
  @Input() entitiesList: SalariesEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<SalariesEntity>();
  @Output() deleteSelected = new EventEmitter<SalariesEntity>();
 
}