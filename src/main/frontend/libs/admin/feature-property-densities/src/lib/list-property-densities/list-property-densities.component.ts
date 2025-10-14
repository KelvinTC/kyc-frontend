import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ClrDatagridStateInterface } from '@clr/angular';
import { PropertyDensitiesEntity, PropertyDensitiesFacade } from '@kyc/fcb/parameters/property-densities/data-access';

@Component({
  selector: 'kyc-list-property-densities',
  templateUrl: './list-property-densities.component.html',
  styleUrls: ['./list-property-densities.component.scss']
})
export class ListPropertyDensitiesComponent {
  public placeholderMessage: string;
  public isUpdate: boolean;
  public isCreate: boolean;
  public isDelete: boolean;
  public selectedEntity: PropertyDensitiesEntity;

  constructor(
    public entityFacade: PropertyDensitiesFacade,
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

  updateEntity(entity: PropertyDensitiesEntity) {
    this.selectedEntity = entity;
    this.isUpdate = true;
  }

  deleteEntity(entity: PropertyDensitiesEntity) {
    this.selectedEntity = entity;
    this.isDelete = true;
  }

}
