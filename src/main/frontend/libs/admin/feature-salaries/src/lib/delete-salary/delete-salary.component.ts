import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { SalariesEntity, SalariesFacade } from '@kyc/fcb/parameters/salaries/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-delete-salary',
  templateUrl: './delete-salary.component.html',
  styleUrls: ['./delete-salary.component.scss']
})
export class DeleteSalaryComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: SalariesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: SalariesFacade) {}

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