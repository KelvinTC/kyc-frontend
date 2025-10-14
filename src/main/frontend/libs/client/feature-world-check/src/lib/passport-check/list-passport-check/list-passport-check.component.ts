import { HttpClient } from '@angular/common/http';
import {
  Component,
  ChangeDetectorRef,
  AfterViewChecked,
  OnInit,
} from '@angular/core';
import { ClrDatagridStateInterface } from '@clr/angular';
import { PassportCheckEntity, PassportCheckFacade } from '@kyc/search/passport-check/data-access';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'kyc-list-passport-check',
  templateUrl: './list-passport-check.component.html',
  styleUrls: ['./list-passport-check.component.scss']
})
export class ListPassportCheckComponent implements OnInit, AfterViewChecked {
  public loading$ = this.passportCheckFacade.loading$;
  public total$ = this.passportCheckFacade.totalPassportCheck$;
  public passportCheck$ = this.passportCheckFacade.allPassportCheck$;
  public placeholderMessage!: string;
  public isCreate!: boolean;
  public isView!: boolean;
  public isValidate!: boolean;
  public selectedPassportCheck: PassportCheckEntity;
  public image: any;
  public img: any;
  public refinitiveImg: any;
 
  constructor(
    public passportCheckFacade: PassportCheckFacade,
    private _httpClient: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.getImage();
  }

  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }

  public getPassportCheckList(state: ClrDatagridStateInterface){
    this.passportCheckFacade.getPaginatedPassportCheck(state);
    this.cdr.detectChanges();
  }

  viewSelected(passportCheckCase: PassportCheckEntity) {
   this.selectedPassportCheck = passportCheckCase;
   this.isView = true;
  }

  validateSelected(passportCheckCase: PassportCheckEntity) {
    this.selectedPassportCheck = passportCheckCase;
    this.isValidate = true;
   }

  refresh(isRefresh: boolean) {
    this.isCreate = false;
    this.isView = false;
    this.isValidate = false;
    return isRefresh ? this.getPassportCheckList({}) : null;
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

  generatePDF(selectedPassport:PassportCheckEntity, action = 'open') {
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
              }
              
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
        text: 'World Check - Passport Check Report',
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
              text: `Name : ${selectedPassport.givenName +' '+selectedPassport.lastName}`,
              bold: true,
            },
            //{ text: `Entity Type : ${selectedCase.entityType}` },
            { text: `Created By : ${selectedPassport.createdBy}` },
            { text: `Created On : ${new Date(selectedPassport.createdDate).toLocaleString()}` },
          ],
          [
            {
              text: `Date: ${new Date().toLocaleString()}`,
              alignment: 'right',
            },
            
          ],
        ],
      },
      {
        text: 'Passport',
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
              'Given Name(s)',
              selectedPassport.givenName,
              'Date of Birth',
              selectedPassport.dateOfBirth,
            ],
            [
              'Last Name(s)',
              selectedPassport.lastName,
              'Document type',
              selectedPassport.documentType,
            ],
            [
              'Gender',
              selectedPassport.gender,
              'Passport/ID Number',
              selectedPassport.identificationNumber,
            ],
            [
              'Issue State',
              selectedPassport.issuingState,
              'Date Of Expiry',
              selectedPassport.dateOfExpiry,
            ],
            [
              'Nationality',
              selectedPassport.nationality,
              'MRZ Matches Document?',
              selectedPassport?.valid ? 'Yes':'Pending',
            ],

          ],
        },
        layout: {
          fillColor: function (rowIndex, node, columnIndex) {
            return (rowIndex % 2 === 0) ? '#CCCCCC' : null;
          }
        }
      },
      {
        text: 'Verification Procedure\n',
        style: 'header'
      },
      {
        text: 
          'Please compare the computed results below with the lines of the Machine Readable Zone(MRZ) on the documents at hand.\n',
      
  
      },
      {
          text: 'First Line : '+`${selectedPassport.content.split(',')[0]}`,
          style: 'sectionHeader',
        },
        {
          text: 'Second Line: '+`${selectedPassport.content.split(',')[1]}`,
          style: 'sectionHeader',
        },
      {text: '\nCharacters marked with a* are used at the discretion of the Issuing State and shall be disregarded.\n\n', color: 'grey'},
      {text: 'MRZ Matches Document: Verification Pending\n\n', bold: true},
      {text: 'If the machine readable code does not match, the document at hand may be a forgery and enhanced due diligence should be performed.'},
      {text: '\nLegal Notice.\n', color: 'grey',fontSize: 10,},
      {text: '\nIn compliance with international standardization all countries issue Machine Readable Zone passports, however, prior to this standard some older passports may not conform with the standard and therefore may not match the results provided by Passport Check. Some countries/states passports may consist of more or less than 9 characters. All characters must be entered except where they contain more than 9, only the first 9 of these characters are required to calculate the result\n\n',fontSize: 10, color: 'grey'},
      {text: 'DISCLAIMER: You are strictly prevented from disclosing or copying the content of this service to third parties excluding regulatory agencies\n',fontSize: 10, color: 'grey'},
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

}
