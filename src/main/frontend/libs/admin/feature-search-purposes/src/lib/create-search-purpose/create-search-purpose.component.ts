import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { SearchPurposesFacade, SearchPurposesEntity } from '@kyc/fcb/parameters/search-purposes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-search-purpose',
  templateUrl: './create-search-purpose.component.html',
  styleUrls: ['./create-search-purpose.component.scss']
})
export class CreateSearchPurposeComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: SearchPurposesFacade) {}

  onSubmit(entity: SearchPurposesEntity) {
    this.entityFacade.createEntity(entity);
    this.loadedSubscription = this.entityFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
