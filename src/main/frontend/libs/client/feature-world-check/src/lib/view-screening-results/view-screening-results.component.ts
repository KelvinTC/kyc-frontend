import { Component, ChangeDetectorRef, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import {
  Result,
  WorldCheckEntity,
  WorldCheckFacade,
} from '@kyc/search/world-check/data-access';
import { HttpClient } from '@angular/common/http';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { Subscription } from 'rxjs';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'kyc-view-screening-results',
  templateUrl: './view-screening-results.component.html',
  styleUrls: ['./view-screening-results.component.scss'],
})
export class ViewScreeningResultsComponent implements OnInit, OnDestroy {
  public placeholderMessage: string;
  public isResolve: boolean;
  public isResolveSelected: boolean;
  public selectedCase: WorldCheckEntity;
  public selectedResult: Result;
  public image: any;
  public img: any;
  public refinitiveImg: any;

  public loadedSubscription = new Subscription();

  constructor(
    public worldCheckFacade: WorldCheckFacade,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private _httpClient: HttpClient,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.worldCheckFacade.selectedWorldCheck$.subscribe(
      (res) => (this.selectedCase = res)
    );
    this.getImage();
  }

  async getImage() {
    await this._httpClient
      .get('assets/images/logo.png', { responseType: 'blob' })
      .toPromise()
      .then((res) => (this.image = res));
    await this.blobToBase64(this.image).then((res) => (this.img = res));
    await this._httpClient
      .get('assets/images/refinitive-logo.png', { responseType: 'blob' })
      .toPromise()
      .then((res) => (this.image = res));
    await this.blobToBase64(this.image).then((res) => (this.refinitiveImg = res));
  }

  blobToBase64(blob) {
    return new Promise((resolve, _) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  }

  getCase() {
    this.worldCheckFacade.getWorldCheckById(
      this.route.snapshot.paramMap.get('caseSystemId')
    );
    this.loadedSubscription =
      this.worldCheckFacade.selectedWorldCheck$.subscribe(
        (res) => (this.selectedCase = res)
      );
    this.cdr.detectChanges();
  }

  getBase64(blob: Blob) {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = function () {
      const base64data = reader.result;
      return base64data;
    };
  }

  generatePDF(action = 'open') {
    let country = '';
    if(this.selectedCase?.country){
      country = this.selectedCase.country
    }
    else{
      country = '-';
    }
    const docDefinition = {
      //footer:  function(currentPage, pageCount) { return currentPage.toString() + ' of ' + pageCount; },
      
      content: [
        {
          columns: [
            {
              table: {
                headerRows: 1,
                body: [],
              },
  
              stack: [
                {
                  columns: [
                    {
                      image: this.img,
                      fit: [100, 100],
                      alignment: 'left',
                      margin: [0, 0],
                    },
                    {
                      image: this.refinitiveImg,
                      fit: [100, 100],
                      alignment: 'right',
                      margin: [0, 0],
                    },
                  ]
                },
              ],
            },
          ],
        },
        {
          text: 'ONE ZB DUE DILLIGENCE PORTAL',
          fontSize: 16,
          alignment: 'center',
          //color: '#047886',
          margin: [10, 10],
        },
        {
          text: 'World Check - Case Report',
          fontSize: 20,
          bold: true,
          alignment: 'center',
          //decoration: 'underline',
          //color: 'skyblue',
        },
        {
          text: 'Details',
          style: 'sectionHeader',
        },
        {
          columns: [
            [
              {
                text: `Name : ${this.selectedCase.fullName}`,
                bold: true,
              },
              //{ text: `Date Of Birth : ---` },
              { text: `Country : ${country}` },
              { text: `Entity Type : ${this.selectedCase.entityType}` },
              { text: `Created By : ${this.selectedCase.createdBy}` },
              { text: `Created On : ${new Date(this.selectedCase.createdDate).toLocaleString()}` },
            ],
            [
              {
                text: `Date: ${new Date().toLocaleString()}`,
                alignment: 'right',
              },
              
              {
                text: `Case Id : ${this.selectedCase.caseId}`,
                alignment: 'right',
              },
            ],
          ],
        },
        {
          text: 'Key Findings',
          style: 'sectionHeader',
        },
        {
          style: 'tableExample',
          table: {
            headerRows: 0,
            widths: [
              'auto',
              'auto',
              'auto',
              'auto',
            ],
            body: [
              [
                'Total Matches',
                this.selectedCase.wcResult.length,
                {},
                {},
              ],
              [
                'Resolved Matches',
                this.selectedCase.wcResult.filter(
                  element => element.resolution !== 'UNRESOLVED'
                ).length,
                {},
                {},
              ],
              [
                'Unresolved Matches',
                this.selectedCase.wcResult.filter(
                  element => element.resolution === 'UNRESOLVED'
                ).length,
                {},
                {},
              ],

            ],
          },
          layout: 'noBorders',
        },
        {
          text: 'World Check Matches',
          style: 'sectionHeader',
        },
        {
          style: 'tableExample',
          table: {
            headerRows: 1,
            widths: [
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
            ],
            body: [
              [
                'Resoltuion Status',
                'Matched Term',
                'Match Score',
                'Match Strength',
                'Gender',
                'Risk',
                'Resolution Reason',
                'Resolution Remark',
              ],
              ...this.selectedCase.wcResult.map((p) => [
                p.status,
                p.matchedTerm,
                p.matchScore,
                p.matchStrength,
                p.gender,
                p.risk,
                p.resolution,
                p.remark,
              ]),
            ],
          },
          layout: {
            fillColor: function (rowIndex, node, columnIndex) {
              if (rowIndex === 0) {
                return '#8abc33';
              }
              return rowIndex % 2 === 0 ? '#CCCCCC' : null;
            }
          },
        },
      ],
      styles: {
        sectionHeader: {
          bold: true,
          //decoration: 'underline',
          fontSize: 14,
          margin: [0, 15, 0, 15],
        },
        tableExample: {
          margin: [0, 5, 0, 15],
        },
        tableHeader: {
          bold: !0,
          fontSize: 11,
          color: 'white',
          fillColor: '#8abc33',
          alignment: 'center',
        },
      },
    };

    if (action === 'download') {
      pdfMake.createPdf(docDefinition).download();
    } else if (action === 'print') {
      pdfMake.createPdf(docDefinition).print();
    } else {
      pdfMake.createPdf(docDefinition).open();
    }
  }

  public goBack() {
    this.location.back();
  }

  viewSelected(worldCheckCaseResult: Result) {
    this.router.navigate(['../',this.selectedCase.caseSystemId,'results', worldCheckCaseResult.referenceId], {
      relativeTo: this.route,
    });
  }

  viewMediaCheck() {
    this.router.navigate(['../',this.selectedCase.caseSystemId,'media-check'], {
      relativeTo: this.route,
    });
  }


  refresh(isRefresh: boolean) {
    this.isResolve = false;
    this.isResolveSelected = false;
    return isRefresh ? this.getCase() : null;
  }

  resolveSelected(worldCheck: Result) {
    this.selectedResult = worldCheck;
    this.isResolveSelected = true;
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }
}
