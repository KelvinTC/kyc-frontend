import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NationalitiesEntity, NationalitiesFacade } from '@kyc/fcb/parameters/nationalities/data-access';

@Component({
  selector: 'kyc-list-nationalities',
  templateUrl: './list-nationalities.component.html',
  styleUrls: ['./list-nationalities.component.scss']
})
export class ListNationalitiesComponent {
  public placeholderMessage: string;
  public isUpdate: boolean;
  public isCreate: boolean;
  public isDelete: boolean;
  public selectedEntity: NationalitiesEntity;

  constructor(
    public entityFacade: NationalitiesFacade,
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

  updateEntity(entity: NationalitiesEntity) {
    this.selectedEntity = entity;
    this.isUpdate = true;
  }

  deleteEntity(entity: NationalitiesEntity) {
    this.selectedEntity = entity;
    this.isDelete = true;
  }

}
