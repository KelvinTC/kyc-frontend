import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  Result,
  WcResult,
  WorldCheckEntity,
  WorldCheckFacade,
} from '@kyc/search/world-check/data-access';
import { Subscription } from 'rxjs';
import { Location } from '@angular/common';
import { WorldCheckRelationshipsFacade } from '@kyc/search/world-check-relationships/data-access';

@Component({
  selector: 'kyc-view-world-check-result',
  templateUrl: './view-world-check-result.component.html',
  styleUrls: ['./view-world-check-result.component.scss'],
})
export class ViewWorldCheckResultComponent implements OnInit, OnDestroy {
  public placeholderMessage: string;
  public isResolveSelected: boolean;
  public selectedResult: WcResult;
  public selectedCase: WorldCheckEntity;

  public loadedSubscription = new Subscription();
  public loadedWorldCheckSubscription = new Subscription();

  constructor(
    public worldCheckFacade: WorldCheckFacade,
    private router: Router,
    public worldCheckProfileFacade: WorldCheckRelationshipsFacade,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.getCase();
  }

  getCase() {
    this.worldCheckProfileFacade.getWorldCheckProfile(
      this.route.snapshot.paramMap.get('resultId')
    );
    this.worldCheckFacade.getWorldCheckById(
      this.route.snapshot.paramMap.get('caseSystemId')
    );
    this.loadedWorldCheckSubscription =
      this.worldCheckFacade.selectedWorldCheck$.subscribe(
        (res) => (this.selectedCase = res)
      );
    this.selectedResult = this.selectedCase.wcResult.find(
      (element) =>
        element.referenceId === this.route.snapshot.paramMap.get('resultId')
    );
    this.cdr.detectChanges();
  }

  public goBack() {
    this.location.back();
  }

  refresh(isRefresh: boolean) {
    this.isResolveSelected = false;
    return isRefresh ? this.getCase() : null;
  }

  viewConnections(){
    this.router.navigate(['connections'], {
      relativeTo: this.route,
    });
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }
}
