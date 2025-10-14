import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { NationalitiesEntity, NationalitiesFacade } from '@kyc/fcb/parameters/nationalities/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-update-nationality',
  templateUrl: './update-nationality.component.html',
  styleUrls: ['./update-nationality.component.scss']
})
export class UpdateNationalityComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: NationalitiesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: NationalitiesFacade) {}

  onSubmit(entity: NationalitiesEntity) {
    this.entityFacade.updateEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
