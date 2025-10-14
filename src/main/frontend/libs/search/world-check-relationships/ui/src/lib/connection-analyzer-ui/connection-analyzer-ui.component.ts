import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { WorldCheckRelationshipsEntity } from '@kyc/search/world-check-relationships/data-access';
import { WcResult } from '@kyc/search/world-check/data-access';
import { Utilities } from '@kyc/shared/utils';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-connection-analyzer-ui',
  templateUrl: './connection-analyzer-ui.component.html',
  styleUrls: ['./connection-analyzer-ui.component.scss']
})
export class ConnectionAnalyzerUiComponent implements OnInit {
  @Input() worldCheckProfile: WorldCheckRelationshipsEntity;
  @Input() worldCheckResult: WcResult;
  @Input() name: string;
  @Input()
  btnState$!: Observable<ClrLoadingState>;
  @Output() closeModal = new EventEmitter();
  public opened = true;
  public formatText = Utilities.decamelize;
  public links =[];
  public nodes =[];
  
 // constructor() { }

  ngOnInit(): void {
    this.worldCheckProfile.associates.forEach(element => {
      this.links.push(
        {
          id: element.targetEntityId,
          source: 'first',
          target: element.targetPrimaryName,
          label: element.entityType
        }
      )
    });

    this.nodes.push(
      {
        id: 'first',
        label: this.name
      }
    )
    this.worldCheckProfile.associates.forEach(element => {
      this.nodes.push(
        {
          id: element.targetPrimaryName,
          label: element.targetPrimaryName,
        }
      )
    });
  }
  

}
