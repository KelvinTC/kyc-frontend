import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { NationalitiesListUiComponent } from './nationalities-list-ui/nationalities-list-ui.component';
import { NationalityFormComponent } from './nationality-form/nationality-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    NationalitiesListUiComponent,
    NationalityFormComponent
  ],
  exports: [
    NationalitiesListUiComponent,
    NationalityFormComponent
  ],
})
export class FcbParametersNationalitiesUiModule {}
