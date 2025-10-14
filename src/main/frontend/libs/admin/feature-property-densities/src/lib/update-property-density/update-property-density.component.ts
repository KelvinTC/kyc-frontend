import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { PropertyDensitiesFacade, PropertyDensitiesEntity } from '@kyc/fcb/parameters/property-densities/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-update-property-density',
  templateUrl: './update-property-density.component.html',
  styleUrls: ['./update-property-density.component.scss']
})
export class UpdatePropertyDensityComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: PropertyDensitiesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: PropertyDensitiesFacade) {}

  onSubmit(entity: PropertyDensitiesEntity) {
    this.entityFacade.updateEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
