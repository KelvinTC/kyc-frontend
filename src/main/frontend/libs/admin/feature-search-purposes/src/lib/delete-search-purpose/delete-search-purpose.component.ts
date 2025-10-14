import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { SearchPurposesEntity, SearchPurposesFacade } from '@kyc/fcb/parameters/search-purposes/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-delete-search-purpose',
  templateUrl: './delete-search-purpose.component.html',
  styleUrls: ['./delete-search-purpose.component.scss']
})
export class DeleteSearchPurposeComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedEntity: SearchPurposesEntity;

  public loadedSubscription = new Subscription();

  constructor(public entityFacade: SearchPurposesFacade) {}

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

