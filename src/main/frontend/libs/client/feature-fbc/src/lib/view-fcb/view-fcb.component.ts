import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FcbEntity, FcbFacade } from '@kyc/search/fcb/data-access';
import { Location } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'kyc-view-fcb',
  templateUrl: './view-fcb.component.html',
  styleUrls: ['./view-fcb.component.scss'],
})
export class ViewFcbComponent implements OnInit, OnDestroy {
  public placeholderMessage: string;
  selectedFcb: FcbEntity;
  public image: any;
  public img: any;

  public loadedSubscription = new Subscription();

  constructor(
    public fcbFacade: FcbFacade,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private _httpClient: HttpClient,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.getResult();
    this.getImage();
  }

  async getImage() {
    await this._httpClient
      .get('assets/images/logo.png', { responseType: 'blob' })
      .toPromise()
      .then((res) => (this.image = res));
    await this.blobToBase64(this.image).then((res) => (this.img = res));
  }

  blobToBase64(blob) {
    return new Promise((resolve, _) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  }

  getBase64(blob: Blob) {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = function () {
      const base64data = reader.result;
      return base64data;
    };
  }

  getResult() {
    this.fcbFacade.getFcbById(this.route.snapshot.paramMap.get('entityId'));
    this.loadedSubscription = this.fcbFacade.selectedFcb$.subscribe(
      (res) => (this.selectedFcb = res)
    );
    this.cdr.detectChanges();
  }

  public goBack() {
    this.location.back();
  }

  getScoreColor(score: number) {
    if (score < 201) {
      return 'red';
    } else if (score < 251) {
      return 'yellow';
    } else if (score < 301) {
      return 'purple';
    } else if (score < 351) {
      return 'cyan';
    } else {
      return 'green';
    }
  }

  getStatusColor(score: string) {
    if (score === 'GREEN') {
      return 'green';
    } else if (score === 'GOOD') {
      return 'blue';
    } else if (score === 'FAIR') {
      return '#87CEEB';
    } else if (score === 'ADVERSE') {
      return 'red';
    } else if (score === 'PEP') {
      return 'black';
    } else {
      return 'brown';
    }
  }

  generatePDF(action = 'open') {
    const inActiveEvents = [];
    inActiveEvents.push([
      {
        text: 'Reported Settled/Paid Up Events',
        style: 'tableHeader',
        colSpan: 5,
        alignment: 'center',
      },
      {},
      {},
      {},
      {},
    ]);
    inActiveEvents.push([
      'Event Type',
      'Counterparty.',
      'Currency',
      'Amount',
      'Comment',
    ]);
    let hasInactive = '';
    this.selectedFcb?.response?.inactive.forEach((element) => {
      const row = [];
      row.push(element.event_type);
      row.push(element.counterparty);
      row.push(element.currency);
      row.push(element.amount);
      row.push(element.comment);
      inActiveEvents.push(row);
    });
    if (inActiveEvents.length < 3) {
      hasInactive = 'No Settled/Paid Up Events Found';
    }
    const activeEvents = [];
    activeEvents.push([
      {
        text: 'Reported Active Credit Events',
        style: 'tableHeader',
        colSpan: 5,
        alignment: 'center',
      },
      {},
      {},
      {},
      {},
    ]);
    activeEvents.push([
      'Event Type',
      'Counterparty.',
      'Currency',
      'Amount',
      'Comment',
    ]);
    let hasActive = '';
    this.selectedFcb?.response?.active.forEach((element) => {
      const row = [];
      row.push(element.event_type);
      row.push(element.counterparty);
      row.push(element.currency);
      row.push(element.amount);
      row.push(element.comment);
      activeEvents.push(row);
    });
    if (activeEvents.length < 3) {
      hasActive = 'No Active Credit Events Found';
    }
    let hasAddresses = '';
    if (this.selectedFcb?.response?.addresses.length < 1) {
      hasAddresses = 'No Addresses Found';
    }
    let hasSearches = '';
    if (this.selectedFcb?.response?.searches.length < 1) {
      hasSearches = 'No Searches Found';
    }
    let hasDirectorships = '';
    if (this.selectedFcb?.response?.searches.length < 1) {
      hasDirectorships = 'No Directorships Found';
    }

    const docDefinition = {
      footer: function (currentPage, pageCount) {
        return {
          stack: [
            {
              columns: [
                {
                  columns: [
                    {
                      width: '*',
                      text: 'Score',
                      alignment: 'right',
                      fontSize: 8,
                      margin: [5, 3],
                      bold: true,
                    },

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'red',
                          lineColor: 'red',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'High Risk - 0 to 200',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'yellow',
                          lineColor: 'yellow',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'Medium - High Risk - 201 to 250',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'purple',
                          lineColor: 'purple',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'High Risk - 251 to 300',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'cyan',
                          lineColor: 'cyan',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'Medium Risk - 301 to 350',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'green',
                          lineColor: 'green',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'High Risk - 351 to 400',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                    {
                      width: 'auto',
                      text:
                        'Pg ' + currentPage.toString() + ' of ' + pageCount,
                      fontSize: 8,
                      margin: [0, 4],
                      bold: true,
                    },
                  ],
                },
              ],
            },
            {
              columns: [
                {
                  columns: [
                    {
                      width: '*',
                      text: 'Status',
                      alignment: 'right',
                      fontSize: 8,
                      margin: [5, 3],
                      bold: true,
                    },

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'green',
                          lineColor: 'green',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'GREEN = No history',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'blue',
                          lineColor: 'blue',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'GOOD = Clean History',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: '#87CEEB',
                          lineColor: '#87CEEB',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'FAIR = Prior Adverse Item(s)',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'red',
                          lineColor: 'red',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'ADVERSE = Open Adverse Items',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'black',
                          lineColor: 'black',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'PEP = Politically Exposed Persona',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
                {
                  columns: [
                    //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

                    {
                      width: 'auto',
                      margin: [0, 5, 0, 0],
                      canvas: [
                        {
                          type: 'rect',
                          x: 0,
                          y: 0,
                          w: 15, // 70 percent completion
                          h: 6,
                          color: 'orange',
                          lineColor: 'orange',
                        },
                      ],
                    },

                    {
                      width: 'auto',
                      text: 'INCONCLUSIVE = Matter Reported, Outcome Still Pending',
                      fontSize: 6,
                      margin: [5, 4],
                    },
                  ],
                },
              ],
            },
          ],
        };
      },
      content: [
        {
          columns: [
            {
              columns: [
                [
                  {
                    text: `Report Serial: ${this.selectedFcb?.fcbResponse?.id}`,
                    alignment: 'left',
                    bold: true,
                  },
                  {
                    text: `Report Date  : ${new Date().toLocaleString()}`,
                    alignment: 'left',
                    bold: true,
                  },

                  {
                    text: `Subscriber   : ${this.selectedFcb?.fcbResponse?.subscriber}`,
                    alignment: 'left',
                    bold: true,
                  },
                  {
                    text: `Generated By: ${this.selectedFcb?.fcbResponse?.username}`,
                    alignment: 'left',
                    bold: true,
                  },
                ],
              ],
            },
            {
              table: {
                headerRows: 1,
                body: [],
              },

              stack: [
                {
                  image: this.img,
                  fit: [100, 100],
                  alignment: 'right',
                  margin: [0, 0],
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
          text: 'FCB - Report',
          fontSize: 20,
          bold: true,
          alignment: 'center',
          //decoration: 'underline',
          //color: 'skyblue',
        },
        {
          text: this.selectedFcb?.fcbResponse?.fullName,
          fontSize: 16,
          alignment: 'center',
          //color: '#047886',
          margin: [10, 10],
        },
        {
          columns: [
            {
              columns: [
                {
                  width: '*',
                  text: 'SCORE:',
                  alignment: 'right',
                  fontSize: 16,
                  margin: [5, 0],
                },

                {
                  width: 'auto',
                  margin: [0, 5, 0, 0],
                  canvas: [
                    {
                      type: 'rect',
                      x: 0,
                      y: 0,
                      w: 35, // 70 percent completion
                      h: 10,
                      color: this.getScoreColor(
                        this.selectedFcb?.fcbResponse?.score
                      ),
                      lineColor: this.getScoreColor(
                        this.selectedFcb?.fcbResponse?.score
                      ),
                    },
                  ],
                },

                {
                  width: '*',
                  text: this.selectedFcb?.fcbResponse?.score,
                  fontSize: 16,
                  margin: [5, 0],
                },
              ],
            },

            {
              columns: [
                {
                  width: '*',
                  text: 'STATUS:',
                  alignment: 'right',
                  fontSize: 16,
                  margin: [5, 0],
                },

                {
                  width: 'auto',
                  margin: [0, 5, 0, 0],
                  canvas: [
                    {
                      type: 'rect',
                      x: 0,
                      y: 0,
                      w: 35, // 70 percent completion
                      h: 10,
                      color: this.getStatusColor(
                        this.selectedFcb?.fcbResponse?.status
                      ),
                      lineColor: this.getStatusColor(
                        this.selectedFcb?.fcbResponse?.status
                      ),
                    },
                  ],
                },

                {
                  width: '*',
                  text: this.selectedFcb?.fcbResponse?.status,
                  fontSize: 16,
                  margin: [5, 0],
                },
              ],
            },
          ],
        },
        { text: ' ', margin: [5, 5] },
        {
          columns: [
            { width: '*', text: '' },
            {
              width: 'auto',
              table: {
                headerRows: 0,
                widths: [150, 150],
                alignment: 'center',

                body: [
                  ['Nationality', this.selectedFcb?.fcbResponse?.nationality],
                  ['Date Of Birth', this.selectedFcb?.fcbResponse?.dob],
                  ['National ID', this.selectedFcb?.fcbResponse?.nationalID],
                  ['Gender', this.selectedFcb?.fcbResponse?.gender],
                  ['Mobile', this.selectedFcb?.fcbResponse?.mobile],
                  [
                    'Property Density',
                    this.selectedFcb?.fcbResponse?.property_density,
                  ],
                  [
                    'Property Status',
                    this.selectedFcb?.fcbResponse?.property_status,
                  ],
                  [
                    'Address',
                    this.selectedFcb?.fcbResponse?.streetno +
                      ' ' +
                      this.selectedFcb?.fcbResponse?.streetname +
                      ' ' +
                      this.selectedFcb?.fcbResponse?.city,
                  ],
                  ['Marital Status', this.selectedFcb?.fcbResponse?.married],
                ],
              },
            },
            { width: '*', text: '' },
          ],
        },

        {
          style: 'tableExample',
          table: {
            headerRows: 2,
            widths: ['*', '*', '*', '*', '*', 'auto'],
            body: [
              [
                {
                  text: 'Addresses (Last 5 years with most recent first)',
                  style: 'tableHeader',
                  colSpan: 6,
                  alignment: 'center',
                },
                {},
                {},
                {},
                {},
                {},
              ],
              [
                'Date',
                'Street Name',
                'City',
                'Country',
                'Property Density',
                'Property Ownership',
              ],
              ...this.selectedFcb?.response?.addresses?.map((p) => [
                p.dateSearched ? p.dateSearched : '-',
                p.streetName ? p.streetName : '-',
                p.city ? p.city : '-',
                p.country ? p.country : '-',
                p.propertyDensity ? p.propertyDensity : '-',
                p.propertyStatus ? p.propertyStatus : '-',
              ]),
            ],
          },
          layout: {
            fillColor: function (rowIndex, node, columnIndex) {
              if (rowIndex === 0) {
                return '#8abc33';
              }
              if (rowIndex === 1) {
                return '#CCCCCC';
              }
              return null;
            },
          },
        },
        {
          text: hasAddresses,
          fontSize: 16,
          alignment: 'center',
          //color: '#047886',
          //margin: [10, 10],
        },
        {
          style: 'tableExample',
          table: {
            headerRows: 2,
            widths: ['*', '*', '*', '*', '*', 'auto'],
            body: [
              [
                {
                  text: 'Previous Searches (Last 5 years with most recent first)',
                  style: 'tableHeader',
                  colSpan: 6,
                  alignment: 'center',
                },
                {},
                {},
                {},
                {},
                {},
              ],
              [
                'Date',
                'Search Purpose',
                'Subscriber',
                'Branch',
                'Score',
                'Status',
              ],
              ...this.selectedFcb?.response?.searches?.map((p) => [
                p.dateSearched ? p.dateSearched : '-',
                p.searchPurpose ? p.searchPurpose : '-',
                p.subscriberName ? p.subscriberName : '-',
                p.branchName ? p.branchName : '-',
                p.score ? p.score : '-',
                p.status ? p.status : '-',
              ]),
            ],
          },
          layout: {
            fillColor: function (rowIndex, node, columnIndex) {
              if (rowIndex === 0) {
                return '#8abc33';
              }
              if (rowIndex === 1) {
                return '#CCCCCC';
              }
              return null;
            },
          },
        },
        {
          text: hasSearches,
          fontSize: 16,
          alignment: 'center',
          //color: '#047886',
          //margin: [10, 10],
        },
        {
          style: 'tableExample',
          table: {
            headerRows: 2,
            widths: ['*', '*', '*', '*', '*', 'auto'],
            body: [
              [
                {
                  text: 'Directorships',
                  style: 'tableHeader',
                  colSpan: 6,
                  alignment: 'center',
                },
                {},
                {},
                {},
                {},
                {},
              ],
              [
                'Company Name',
                'Trade Name',
                'Reg No.',
                'D.O.F',
                'Date Sent',
                'Status',
              ],
              ...this.selectedFcb?.response?.directorships?.map((p) => [
                p.company_name ? p.company_name : '-',
                p.trade_name ? p.trade_name : '-',
                p.registration_number ? p.registration_number : '-',
                p.dof ? p.dof : '-',
                p.date_searched ? p.date_searched : '-',
                p.status ? p.status : '-',
              ]),
            ],
          },
          layout: {
            fillColor: function (rowIndex, node, columnIndex) {
              if (rowIndex === 0) {
                return '#8abc33';
              }
              if (rowIndex === 1) {
                return '#CCCCCC';
              }
              return null;
            },
          },
        },
        {
          text: hasDirectorships,
          fontSize: 16,
          alignment: 'center',
          //color: '#047886',
          //margin: [10, 10],
        },

        {
          style: 'tableExample',
          table: {
            headerRows: 2,
            widths: ['*', '*', '*', '*', 'auto'],
            body: activeEvents,
          },
          layout: {
            fillColor: function (rowIndex, node, columnIndex) {
              if (rowIndex === 0) {
                return '#8abc33';
              }
              if (rowIndex === 1) {
                return '#CCCCCC';
              }
              return null;
            },
          },
        },
        {
          text: hasActive,
          fontSize: 16,
          alignment: 'center',
          //color: '#047886',
          //margin: [10, 10],
        },
        {
          style: 'tableExample',
          table: {
            headerRows: 2,
            widths: ['*', '*', '*', '*', 'auto'],
            body: inActiveEvents,
          },
          layout: {
            fillColor: function (rowIndex, node, columnIndex) {
              if (rowIndex === 0) {
                return '#8abc33';
              }
              if (rowIndex === 1) {
                return '#CCCCCC';
              }
              return null;
            },
          },
        },
        {
          text: hasInactive,
          fontSize: 16,
          alignment: 'center',
          //color: '#047886',
          //margin: [10, 10],
        },
        //         {
        //           text: `LEGEND`,
        //           alignment: 'left',
        //           bold: true,
        //         },
        // {
        // columns: [
        // {            columns: [
        //       { width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3], bold:true,},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'red',
        //         lineColor: 'red',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'High Risk - 0 to 200',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'yellow',
        //         lineColor: 'yellow',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'Medium - High Risk - 201 to 250',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'purple',
        //         lineColor: 'purple',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'High Risk - 251 to 300',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'cyan',
        //         lineColor: 'cyan',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'Medium Risk - 301 to 350',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'green',
        //         lineColor: 'green',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'High Risk - 351 to 400',fontSize: 6, margin: [5,4] },
        //   ],},
        // ],

        // },
        // {
        // columns: [
        // {            columns: [
        //       { width: '*', text: 'Status',alignment: 'right' ,fontSize: 8, margin: [5,3], bold:true,},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'green',
        //         lineColor: 'green',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'GREEN = No history',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'blue',
        //         lineColor: 'blue',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'GOOD = Clean History',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: '#87CEEB',
        //         lineColor: '#87CEEB',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'FAIR = Prior Adverse Item(s)',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'red',
        //         lineColor: 'red',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'ADVERSE = Open Adverse Items',fontSize: 6, margin: [5,4] },
        //   ],},
        //   {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'black',
        //         lineColor: 'black',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'PEP = Politically Exposed Persona',fontSize: 6, margin: [5,4] },
        //   ],},
        //    {            columns: [
        //       //{ width: '*', text: 'Score',alignment: 'right' ,fontSize: 8, margin: [5,3]},

        //       {
        //           width: 'auto',
        //           margin: [0,5,0,0],
        //           canvas: [
        //               {
        //         type: 'rect',
        //         x: 0,
        //         y: 0,
        //         w: 15, // 70 percent completion
        //         h: 6,
        //         color: 'orange',
        //         lineColor: 'orange',
        //       },
        //           ],
        //       },

        //       { width: 'auto', text: 'INCONCLUSIVE = Matter Reported, Outcome Still Pending',fontSize: 6, margin: [5,4] },
        //   ],},
        // ],

        // },
      ],
      styles: {
        sectionHeader: {
          bold: true,
          //decoration: 'underline',
          fontSize: 14,
          margin: [0, 15, 0, 15],
        },
        tableExample: {
          margin: [0, 15, 0, 15],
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

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }
}
