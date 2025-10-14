import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { EGovFacade } from '@kyc/search/e-gov/data-access';

@Component({
  selector: 'kyc-view-e-gov',
  templateUrl: './view-e-gov.component.html',
  styleUrls: ['./view-e-gov.component.scss']
})
export class ViewEGovComponent implements OnInit {

  constructor(
    public egovFacade: EGovFacade,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private location: Location
  ) { }

  ngOnInit(): void {
    this.getEntity();
  }

  getEntity(){
    this.egovFacade.getEGovById(this.route.snapshot.paramMap.get('batchId'));
    this.cdr.detectChanges();
  }

  public goBack() {
    this.location.back();
  }

}
