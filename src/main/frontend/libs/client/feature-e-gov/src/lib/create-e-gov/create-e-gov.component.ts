import { Component, Output, EventEmitter, OnDestroy } from '@angular/core';
import { EGovFacade, EGovEntity } from '@kyc/search/e-gov/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-e-gov',
  templateUrl: './create-e-gov.component.html',
  styleUrls: ['./create-e-gov.component.scss']
})
export class CreateEGovComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(public eGovFacade: EGovFacade) { }

  onSubmit(eGov: string){
    this.eGovFacade.createEGov(eGov);
    this.loadedSubscription = this.eGovFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
