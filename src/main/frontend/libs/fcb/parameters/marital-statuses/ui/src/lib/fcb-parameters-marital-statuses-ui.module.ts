import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaritalStatusesListUiComponent } from './marital-statuses-list-ui/marital-statuses-list-ui.component';
import { MaritalStatusFormComponent } from './marital-status-form/marital-status-form.component';

@NgModule({
  imports: [CommonModule],
  declarations: [
    MaritalStatusesListUiComponent,
    MaritalStatusFormComponent
  ],
})
export class FcbParametersMaritalStatusesUiModule {}
