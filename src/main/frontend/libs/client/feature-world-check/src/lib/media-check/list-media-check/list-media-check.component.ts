import {
  Component,
  ChangeDetectorRef,
  AfterViewChecked,
  OnInit,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ClrDatagridStateInterface } from '@clr/angular';
import { ArticleSummary, MediaCheckEntity, MediaCheckFacade } from '@kyc/search/media-check/data-access';
import { Location } from '@angular/common';

@Component({
  selector: 'kyc-list-media-check',
  templateUrl: './list-media-check.component.html',
  styleUrls: ['./list-media-check.component.scss']
})
export class ListMediaCheckComponent implements OnInit, AfterViewChecked {
  public loading$ = this.mediaCheckFacade.loading$;
  public total$ = this.mediaCheckFacade.totalMediaCheck$;
  public mediaCheck$ = this.mediaCheckFacade.allMediaCheck$;
  public placeholderMessage!: string;
  public selectedMediaCheck: MediaCheckEntity;
 
  constructor(
    public mediaCheckFacade: MediaCheckFacade,
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.getMediaCheckList({});
  }

  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getMediaCheckList(state: ClrDatagridStateInterface){
    this.mediaCheckFacade.getAllMediaCheck(this.route.snapshot.paramMap.get('caseSystemId'));
    this.cdr.detectChanges();
  }

  refresh(isRefresh: boolean) {
    return isRefresh ? this.getMediaCheckList({}) : null;
  }


  viewSelected(article: ArticleSummary) {
    console.log(this.route.snapshot.paramMap.get('caseSystemId'));
    this.router.navigate(['../../',this.route.snapshot.paramMap.get('caseSystemId'),'media-check', article.articleId], {
      relativeTo: this.route,
    });
  }

  public goBack() {
    this.location.back();
  }



}
