import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { SearchPurposesFacade, SearchPurposesEntity } from '@kyc/fcb/parameters/search-purposes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-update-search-purpose',
  templateUrl: './update-search-purpose.component.html',
  styleUrls: ['./update-search-purpose.component.scss']
})
export class UpdateSearchPurposeComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: SearchPurposesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: SearchPurposesFacade) {}

  onSubmit(entity: SearchPurposesEntity) {
    this.entityFacade.updateEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
