import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { NationalitiesEntity } from '@kyc/fcb/parameters/nationalities/data-access';

@Component({
  selector: 'kyc-nationalities-list-ui',
  templateUrl: './nationalities-list-ui.component.html',
  styleUrls: ['./nationalities-list-ui.component.scss']
})
export class NationalitiesListUiComponent {
  @Input() entitiesList: NationalitiesEntity[];
  @Input() total: number;
  @Input() loading = true;
  @Input() placeholderMessage: string;
  @Output() updatedState = new EventEmitter<ClrDatagridStateInterface>();
  @Output() updateSelected = new EventEmitter<NationalitiesEntity>();
  @Output() deleteSelected = new EventEmitter<NationalitiesEntity>();
 
}