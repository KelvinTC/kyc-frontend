import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { SalariesFacade, SalariesEntity } from '@kyc/fcb/parameters/salaries/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-salary',
  templateUrl: './create-salary.component.html',
  styleUrls: ['./create-salary.component.scss']
})
export class CreateSalaryComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: SalariesFacade) {}

  onSubmit(entity: SalariesEntity) {
    this.entityFacade.createEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
