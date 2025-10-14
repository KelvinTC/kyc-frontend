import {
  Component,
  ChangeDetectorRef,
  AfterViewChecked,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ClrDatagridStateInterface } from '@clr/angular';
import { FcbEntity, FcbFacade } from '@kyc/search/fcb/data-access';

@Component({
  selector: 'kyc-list-fcb',
  templateUrl: './list-fcb.component.html',
  styleUrls: ['./list-fcb.component.scss']
})
export class ListFcbComponent implements AfterViewChecked {
  public loading$ = this.fcbFacade.loading$;
  public total$ = this.fcbFacade.totalFcb$;
  public fcb$ = this.fcbFacade.allFcb$;
  public placeholderMessage!: string;
  public isUpdate!: boolean;
  public isCreate!: boolean;
  public selectedFcb: FcbEntity;

  constructor(
    public fcbFacade: FcbFacade,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getFcbList(state: ClrDatagridStateInterface){
    this.fcbFacade.getPaginatedFcb(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isUpdate = false;
    this.isCreate = false;

    return isRefresh ? this.getFcbList({}) : null;
  }

  updateFcb(fcb: FcbEntity){
    this.selectedFcb = fcb;
    this.isUpdate = true;
  }

  viewSelected(fcb: FcbEntity) {
    this.router.navigate(['../', fcb.id], {
      relativeTo: this.route,
    });

  }



}
