import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { SearchPurposesEntity } from '@kyc/fcb/parameters/search-purposes/data-access';

@Component({
  selector: 'kyc-search-purposes-list-ui',
  templateUrl: './search-purposes-list-ui.component.html',
  styleUrls: ['./search-purposes-list-ui.component.scss']
})
export class SearchPurposesListUiComponent {
  @Input() entitiesList: SearchPurposesEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<SearchPurposesEntity>();
  @Output() deleteSelected = new EventEmitter<SearchPurposesEntity>();
 
}