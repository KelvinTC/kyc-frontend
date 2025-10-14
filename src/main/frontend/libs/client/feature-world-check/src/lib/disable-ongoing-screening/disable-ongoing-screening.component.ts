import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { WorldCheckEntity, WorldCheckFacade } from '@kyc/search/world-check/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-disable-ongoing-screening',
  templateUrl: './disable-ongoing-screening.component.html',
  styleUrls: ['./disable-ongoing-screening.component.scss']
})
export class DisableOngoingScreeningComponent implements OnDestroy {
  @Input() worldCheck: WorldCheckEntity;
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();


  constructor(
    public worldCheckFacade: WorldCheckFacade
    ) { }


  onSubmit(){
    this.worldCheckFacade.disableOngoingScreening(this.worldCheck.caseSystemId);
    this.loadedSubscription = this.worldCheckFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}