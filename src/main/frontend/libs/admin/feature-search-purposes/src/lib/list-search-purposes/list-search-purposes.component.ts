import { ChangeDetectorRef, Component } from '@angular/core';
import { SearchPurposesEntity, SearchPurposesFacade } from '@kyc/fcb/parameters/search-purposes/data-access';

@Component({
  selector: 'kyc-list-search-purposes',
  templateUrl: './list-search-purposes.component.html',
  styleUrls: ['./list-search-purposes.component.scss']
})
export class ListSearchPurposesComponent {
  public placeholderMessage: string;
  public isUpdate: boolean;
  public isCreate: boolean;
  public isDelete: boolean;
  public selectedEntity: SearchPurposesEntity;

  constructor(
    public entityFacade: SearchPurposesFacade,
    private cdr: ChangeDetectorRef
  ) { }


  public getEntityList() {
    this.entityFacade.init();
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isUpdate = false;
    this.isCreate = false;
    this.isDelete = false;

    return isRefresh ? this.getEntityList() : null;
  }

  updateEntity(entity: SearchPurposesEntity) {
    this.selectedEntity = entity;
    this.isUpdate = true;
  }

  deleteEntity(entity: SearchPurposesEntity) {
    this.selectedEntity = entity;
    this.isDelete = true;
  }

}
