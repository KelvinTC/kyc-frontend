import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { EGovDetailsComponent } from './e-gov-details/e-gov-details.component';
import { EGovFormComponent } from './e-gov-form/e-gov-form.component';
import { EGovListUiComponent } from './e-gov-list-ui/e-gov-list-ui.component';
import { EGovFileUploadComponent } from './e-gov-file-upload/e-gov-file-upload.component';
import { EGovBatchesListUiComponent } from './e-gov-batches-list-ui/e-gov-batches-list-ui.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    EGovDetailsComponent,
    EGovFormComponent,
    EGovListUiComponent,
    EGovFileUploadComponent,
    EGovBatchesListUiComponent
  ],
  exports: [
    EGovDetailsComponent,
    EGovFormComponent,
    EGovListUiComponent,
    EGovFileUploadComponent,
    EGovBatchesListUiComponent
  ],
})
export class SearchEGovUiModule {}
