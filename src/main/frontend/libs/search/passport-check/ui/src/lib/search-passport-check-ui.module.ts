import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { PassportCheckFormComponent } from './passport-check-form/passport-check-form.component';
import { PassportCheckDetailsComponent } from './passport-check-details/passport-check-details.component';
import { PassportCheckListUiComponent } from './passport-check-list-ui/passport-check-list-ui.component';
import { ValidatePassportFormComponent } from './validate-passport-form/validate-passport-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    PassportCheckFormComponent,
    PassportCheckDetailsComponent,
    PassportCheckListUiComponent,
    ValidatePassportFormComponent
  ],
  exports: [
    PassportCheckFormComponent,
    PassportCheckDetailsComponent,
    PassportCheckListUiComponent,
    ValidatePassportFormComponent
  ],
})
export class SearchPassportCheckUiModule {}
