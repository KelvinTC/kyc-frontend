import {
  Component,
  ChangeDetectorRef,
  AfterViewChecked,
} from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { EGovEntity, EGovFacade } from '@kyc/search/e-gov/data-access';

@Component({
  selector: 'kyc-list-e-gov',
  templateUrl: './list-e-gov.component.html',
  styleUrls: ['./list-e-gov.component.scss']
})
export class ListEGovComponent implements AfterViewChecked {
  public loading$ = this.eGovFacade.loading$;
  public total$ = this.eGovFacade.totalEGov$;
  public eGov$ = this.eGovFacade.allEGov$;
  public placeholderMessage!: string;
  public isUpdate!: boolean;
  public isCreate!: boolean;
  public isFileUpload!: boolean;
  public selectedEGov: EGovEntity;
 
  constructor(
    public eGovFacade: EGovFacade,
    private cdr: ChangeDetectorRef
  ) { }

  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getEGovList(state: ClrDatagridStateInterface){
    this.eGovFacade.getPaginatedEGov(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isUpdate = false;
    this.isCreate = false;
    this.isFileUpload = false;
    return isRefresh ? this.getEGovList({}) : null;
  }

  updateEGov(eGov: EGovEntity){
    this.selectedEGov = eGov;
    this.isUpdate = true;
  }

}
