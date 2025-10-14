import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { PropertyDensitiesEntity, PropertyDensitiesFacade } from '@kyc/fcb/parameters/property-densities/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-delete-property-density',
  templateUrl: './delete-property-density.component.html',
  styleUrls: ['./delete-property-density.component.scss']
})
export class DeletePropertyDensityComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: PropertyDensitiesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: PropertyDensitiesFacade) {}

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

