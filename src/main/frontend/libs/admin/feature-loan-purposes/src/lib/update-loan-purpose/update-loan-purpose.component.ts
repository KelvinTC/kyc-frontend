import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { LoanPurposesFacade, LoanPurposesEntity } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-update-loan-purpose',
  templateUrl: './update-loan-purpose.component.html',
  styleUrls: ['./update-loan-purpose.component.scss']
})
export class UpdateLoanPurposeComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: LoanPurposesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: LoanPurposesFacade) {}

  onSubmit(entity: LoanPurposesEntity) {
    this.entityFacade.updateEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
