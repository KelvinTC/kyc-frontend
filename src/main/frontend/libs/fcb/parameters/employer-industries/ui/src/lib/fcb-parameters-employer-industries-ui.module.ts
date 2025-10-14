import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { EmployerIndustriesListUiComponent } from './employer-industries-list-ui/employer-industries-list-ui.component';
import { EmployerIndustryFormComponent } from './employer-industry-form/employer-industry-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    EmployerIndustriesListUiComponent,
    EmployerIndustryFormComponent
  ],
  exports: [
    EmployerIndustriesListUiComponent,
    EmployerIndustryFormComponent
  ],
})
export class FcbParametersEmployerIndustriesUiModule {}
