import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { OccupationClassesFacade, OccupationClassesEntity } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-update-occupation-class',
  templateUrl: './update-occupation-class.component.html',
  styleUrls: ['./update-occupation-class.component.scss']
})
export class UpdateOccupationClassComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: OccupationClassesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: OccupationClassesFacade) {}

  onSubmit(entity: OccupationClassesEntity) {
    this.entityFacade.updateEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
