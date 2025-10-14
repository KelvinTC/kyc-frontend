import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { OccupationClassesFacade, OccupationClassesEntity } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-occupation-class',
  templateUrl: './create-occupation-class.component.html',
  styleUrls: ['./create-occupation-class.component.scss']
})
export class CreateOccupationClassComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: OccupationClassesFacade) {}

  onSubmit(entity: OccupationClassesEntity) {
    this.entityFacade.createEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
