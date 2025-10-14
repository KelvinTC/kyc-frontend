import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { SalariesEntity, SalariesFacade } from '@kyc/fcb/parameters/salaries/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-update-salary',
  templateUrl: './update-salary.component.html',
  styleUrls: ['./update-salary.component.scss']
})
export class UpdateSalaryComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: SalariesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: SalariesFacade) {}

  onSubmit(entity: SalariesEntity) {
    this.entityFacade.updateEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
