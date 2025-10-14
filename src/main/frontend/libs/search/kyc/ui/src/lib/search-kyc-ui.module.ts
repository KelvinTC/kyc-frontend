import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { KycDetailsComponent } from './kyc-details/kyc-details.component';
import { KycFormComponent } from './kyc-form/kyc-form.component';
import { KycListUiComponent } from './kyc-list-ui/kyc-list-ui.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    KycDetailsComponent,
    KycFormComponent,
    KycListUiComponent
  ],
  exports: [
    KycDetailsComponent,
    KycFormComponent,
    KycListUiComponent
  ],
})
export class SearchKycUiModule {}
