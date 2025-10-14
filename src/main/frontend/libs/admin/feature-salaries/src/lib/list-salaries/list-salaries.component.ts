import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SalariesEntity, SalariesFacade } from '@kyc/fcb/parameters/salaries/data-access';

@Component({
  selector: 'kyc-list-salaries',
  templateUrl: './list-salaries.component.html',
  styleUrls: ['./list-salaries.component.scss']
})
export class ListSalariesComponent {
  public placeholderMessage: string;
  public isUpdate: boolean;
  public isCreate: boolean;
  public isDelete: boolean;
  public selectedEntity: SalariesEntity;

  constructor(
    public entityFacade: SalariesFacade,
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

  updateEntity(entity: SalariesEntity) {
    this.selectedEntity = entity;
    this.isUpdate = true;
  }

  deleteEntity(entity: SalariesEntity) {
    this.selectedEntity = entity;
    this.isDelete = true;
  }

}
