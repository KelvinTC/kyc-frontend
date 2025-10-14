import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
  selector: 'kyc-connection-risk-analyzer',
  templateUrl: './connection-risk-analyzer.component.html',
  styleUrls: ['./connection-risk-analyzer.component.scss']
})
export class ConnectionRiskAnalyzerComponent implements OnInit, OnDestroy {
  public placeholderMessage: string;
  public isResolveSelected: boolean;
  public selectedResult: WcResult;
  public selectedCase: WorldCheckEntity;

  public loadedSubscription = new Subscription();
  public loadedWorldCheckSubscription = new Subscription();

  constructor(
    public worldCheckFacade: WorldCheckFacade,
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

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }
}
