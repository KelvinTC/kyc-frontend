import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { LoanPurposesFacade, LoanPurposesEntity } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-loan-purpose',
  templateUrl: './create-loan-purpose.component.html',
  styleUrls: ['./create-loan-purpose.component.scss']
})
export class CreateLoanPurposeComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: LoanPurposesFacade) {}

  onSubmit(entity: LoanPurposesEntity) {
    this.entityFacade.createEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
