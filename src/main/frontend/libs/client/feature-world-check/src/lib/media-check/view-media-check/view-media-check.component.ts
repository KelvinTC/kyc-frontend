import {
    ChangeDetectorRef,
    Component, OnDestroy, OnInit,
  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ArticleSummary, FullArticle, MediaCheckEntity, MediaCheckFacade, Result } from '@kyc/search/media-check/data-access';
import { Subscription } from 'rxjs';
import { Location } from '@angular/common';
  
  @Component({
    selector: 'kyc-view-media-check',
    templateUrl: './view-media-check.component.html',
    styleUrls: ['./view-media-check.component.scss']
  })
  export class ViewMediaCheckComponent implements OnInit, OnDestroy {
    public placeholderMessage: string;
    public isResolveSelected: boolean;
    public selectedCase: FullArticle;
  
    public loadedSubscription = new Subscription();
    public loadedMediaCheckSubscription = new Subscription();
  
    constructor(
      public mediaCheckFacade: MediaCheckFacade,
      private route: ActivatedRoute,
      private cdr: ChangeDetectorRef,
      private location: Location
    ) {}
  
    ngOnInit(): void {
      this.getCase();
    }
  
    getCase() {

      this.mediaCheckFacade.getMediaCheckById(
        this.route.snapshot.paramMap.get('caseSystemId'),
        this.route.snapshot.paramMap.get('articleId')
      );
      // this.loadedMediaCheckSubscription =
      //   this.mediaCheckFacade.selectedMediaCheck$.subscribe(
      //     (res) => (this.selectedCase = res)
      //   );
      //this.cdr.detectChanges();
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
  