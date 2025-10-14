import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { LoanPurposesEntity, LoanPurposesFacade } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-delete-loan-purpose',
  templateUrl: './delete-loan-purpose.component.html',
  styleUrls: ['./delete-loan-purpose.component.scss']
})
export class DeleteLoanPurposeComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: LoanPurposesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: LoanPurposesFacade) {}

  onSubmit() {
    this.entityFacade.deleteEntity(this.selectedEntity.id);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}

