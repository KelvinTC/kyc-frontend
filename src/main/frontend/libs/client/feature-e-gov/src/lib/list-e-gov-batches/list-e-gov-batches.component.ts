import { AfterViewChecked, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { EGovBatchesEntity, EGovFacade, EGovService } from '@kyc/search/e-gov/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-list-e-gov-batches',
  templateUrl: './list-e-gov-batches.component.html',
  styleUrls: ['./list-e-gov-batches.component.scss']
})
export class ListEGovBatchesComponent implements OnInit, AfterViewChecked, OnDestroy {
  public loading$ = this.eGovFacade.loading$;
  public total$ = this.eGovFacade.totalEGovBatches$;
  public eGov$ = this.eGovFacade.allEGovBatches$;
  public placeholderMessage!: string;
  public selectedEGov: EGovBatchesEntity;

  public loadedSubscription = new Subscription();

  constructor(
    public eGovFacade: EGovFacade,
    public eGovService: EGovService,
    private cdr: ChangeDetectorRef
  ) { }


  ngOnInit(): void {
    this.getEGovBatchesList({});
  }

  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getEGovBatchesList(state: ClrDatagridStateInterface){
    this.eGovFacade.getPaginatedEGovBatches(state);
  }

  refresh(isRefresh: boolean) {
    return isRefresh ? this.getEGovBatchesList({}) : null;
  }

  updateEGov(eGov: EGovBatchesEntity){
    this.loadedSubscription = this.eGovService.downloadBatch(eGov.fileId).subscribe();
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }

}
