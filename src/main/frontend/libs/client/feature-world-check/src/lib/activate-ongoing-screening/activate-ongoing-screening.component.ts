import { ChangeDetectorRef, Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WorldCheckEntity, WorldCheckFacade } from '@kyc/search/world-check/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-activate-ongoing-screening',
  templateUrl: './activate-ongoing-screening.component.html',
  styleUrls: ['./activate-ongoing-screening.component.scss']
})
export class ActivateOngoingScreeningComponent implements OnDestroy {
  @Input() worldCheck: WorldCheckEntity;
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();


  constructor(
    public worldCheckFacade: WorldCheckFacade
    ) { }


  onSubmit(){
    this.worldCheckFacade.activateOngoingScreening(this.worldCheck.caseSystemId);
    this.loadedSubscription = this.worldCheckFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
