import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { NationalitiesFacade, NationalitiesEntity } from '@kyc/fcb/parameters/nationalities/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-nationality',
  templateUrl: './create-nationality.component.html',
  styleUrls: ['./create-nationality.component.scss']
})
export class CreateNationalityComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: NationalitiesFacade) {}

  onSubmit(entity: NationalitiesEntity) {
    this.entityFacade.createEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
