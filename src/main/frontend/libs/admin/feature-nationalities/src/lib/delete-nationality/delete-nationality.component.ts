import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { NationalitiesEntity, NationalitiesFacade } from '@kyc/fcb/parameters/nationalities/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-delete-nationality',
  templateUrl: './delete-nationality.component.html',
  styleUrls: ['./delete-nationality.component.scss']
})
export class DeleteNationalityComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: NationalitiesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: NationalitiesFacade) {}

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