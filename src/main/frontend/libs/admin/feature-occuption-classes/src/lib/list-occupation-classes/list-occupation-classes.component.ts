import { ChangeDetectorRef, Component } from '@angular/core';
import { OccupationClassesEntity, OccupationClassesFacade } from '@kyc/fcb/parameters/occupation-classes/data-access';

@Component({
  selector: 'kyc-list-occupation-classes',
  templateUrl: './list-occupation-classes.component.html',
  styleUrls: ['./list-occupation-classes.component.scss']
})
export class ListOccupationClassesComponent {
  public placeholderMessage: string;
  public isUpdate: boolean;
  public isCreate: boolean;
  public isDelete: boolean;
  public selectedEntity: OccupationClassesEntity;

  constructor(
    public entityFacade: OccupationClassesFacade,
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

  updateEntity(entity: OccupationClassesEntity) {
    this.selectedEntity = entity;
    this.isUpdate = true;
  }

  deleteEntity(entity: OccupationClassesEntity) {
    this.selectedEntity = entity;
    this.isDelete = true;
  }

}
