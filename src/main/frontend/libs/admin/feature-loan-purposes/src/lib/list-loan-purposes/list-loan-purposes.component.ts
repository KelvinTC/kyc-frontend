import { ChangeDetectorRef, Component } from '@angular/core';
import { LoanPurposesEntity, LoanPurposesFacade } from '@kyc/fcb/parameters/loan-purposes/data-access';

@Component({
  selector: 'kyc-list-loan-purposes',
  templateUrl: './list-loan-purposes.component.html',
  styleUrls: ['./list-loan-purposes.component.scss']
})
export class ListLoanPurposesComponent {
  public placeholderMessage: string;
  public isUpdate: boolean;
  public isCreate: boolean;
  public isDelete: boolean;
  public selectedEntity: LoanPurposesEntity;

  constructor(
    public entityFacade: LoanPurposesFacade,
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

  updateEntity(entity: LoanPurposesEntity) {
    this.selectedEntity = entity;
    this.isUpdate = true;
  }

  deleteEntity(entity: LoanPurposesEntity) {
    this.selectedEntity = entity;
    this.isDelete = true;
  }

}
