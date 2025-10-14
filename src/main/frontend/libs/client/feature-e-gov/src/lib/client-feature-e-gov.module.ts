import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { SearchEGovDataAccessModule } from '@kyc/search/e-gov/data-access';
import { SearchEGovUiModule } from '@kyc/search/e-gov/ui';
import { ListEGovComponent } from './list-e-gov/list-e-gov.component';
import { CreateEGovComponent } from './create-e-gov/create-e-gov.component';
import { CreateEGovByFileUploadComponent } from './create-e-gov-by-file-upload/create-e-gov-by-file-upload.component';
import { ViewEGovComponent } from './view-e-gov/view-e-gov.component';
import { ListEGovBatchesComponent } from './list-e-gov-batches/list-e-gov-batches.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    SearchEGovDataAccessModule,
    SearchEGovUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListEGovComponent },
      { path: ':batchId', component: ViewEGovComponent },
    ]),
  ],
  declarations: [
    ListEGovComponent,
    CreateEGovComponent,
    CreateEGovByFileUploadComponent,
    ViewEGovComponent,
    ListEGovBatchesComponent
  ],
})
export class ClientFeatureEGovModule {}
