import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FcbEntity } from '@kyc/search/fcb/data-access';

@Component({
  selector: 'kyc-fcb-result',
  templateUrl: './fcb-result.component.html',
  styleUrls: ['./fcb-result.component.scss']
})
export class FcbResultComponent  {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: FcbEntity;


}
