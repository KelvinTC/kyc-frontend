import {
  Component,
  ChangeDetectorRef,
  AfterViewChecked,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ClrDatagridStateInterface } from '@clr/angular';
import { WorldCheckEntity, WorldCheckFacade } from '@kyc/search/world-check/data-access';

@Component({
  selector: 'kyc-list-world-check',
  templateUrl: './list-world-check.component.html',
  styleUrls: ['./list-world-check.component.scss']
})
export class ListWorldCheckComponent implements AfterViewChecked {
  public loading$ = this.worldCheckFacade.loading$;
  public total$ = this.worldCheckFacade.totalWorldCheck$;
  public worldCheck$ = this.worldCheckFacade.allWorldCheck$;
  public placeholderMessage!: string;
  public isUpdate!: boolean;
  public isCreate!: boolean;
  public isPassportCheck!: boolean;
  public isCorporate!:boolean;
  public isActivateOngoingScreeening!:boolean;
  public isDisableOngoingScreeening!:boolean;
  public selectedWorldCheck: WorldCheckEntity;
 
  constructor(
    public worldCheckFacade: WorldCheckFacade,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getWorldCheckList(state: ClrDatagridStateInterface){
    this.worldCheckFacade.getPaginatedWorldCheck(state);
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    this.isUpdate = false;
    this.isCreate = false;
    this.isCorporate = false;
    this.isPassportCheck = false;
    this.isActivateOngoingScreeening = false;
    this.isDisableOngoingScreeening =false;
    return isRefresh ? this.getWorldCheckList({}) : null;
  }

  updateWorldCheck(worldCheck: WorldCheckEntity){
    this.selectedWorldCheck = worldCheck;
    this.isUpdate = true;
  }

  viewSelected(worldCheckCase: WorldCheckEntity) {
    this.router.navigate(['../', worldCheckCase.caseSystemId], {
      relativeTo: this.route,
    });
  }

  activateOngoingScreening(worldCheckCase: WorldCheckEntity){
    this.selectedWorldCheck = worldCheckCase;
    this.isActivateOngoingScreeening = true;
  }

  disableOngoingScreening(worldCheckCase: WorldCheckEntity){
    this.selectedWorldCheck = worldCheckCase;
    this.isDisableOngoingScreeening = true;
  }


}
