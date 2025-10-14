import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { OccupationClassesEntity, OccupationClassesFacade } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-delete-occupation-class',
  templateUrl: './delete-occupation-class.component.html',
  styleUrls: ['./delete-occupation-class.component.scss']
})
export class DeleteOccupationClassComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: OccupationClassesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: OccupationClassesFacade) {}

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

