import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { SalariesListUiComponent } from './salaries-list-ui/salaries-list-ui.component';
import { SalaryFormComponent } from './salary-form/salary-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    SalariesListUiComponent,
    SalaryFormComponent
  ],
  exports: [
    SalariesListUiComponent,
    SalaryFormComponent
  ],
})
export class FcbParametersSalariesUiModule {}
