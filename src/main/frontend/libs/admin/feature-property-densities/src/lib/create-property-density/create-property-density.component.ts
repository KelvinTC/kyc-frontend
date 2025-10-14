import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { PropertyDensitiesEntity, PropertyDensitiesFacade } from '@kyc/fcb/parameters/property-densities/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-property-density',
  templateUrl: './create-property-density.component.html',
  styleUrls: ['./create-property-density.component.scss']
})
export class CreatePropertyDensityComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: PropertyDensitiesFacade) {}

  onSubmit(entity: PropertyDensitiesEntity) {
    this.entityFacade.createEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
