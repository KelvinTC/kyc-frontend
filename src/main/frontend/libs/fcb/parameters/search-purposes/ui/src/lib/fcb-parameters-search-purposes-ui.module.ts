import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { SearchPurposesListUiComponent } from './search-purposes-list-ui/search-purposes-list-ui.component';
import { SearchPurposeFormComponent } from './search-purpose-form/search-purpose-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    SearchPurposesListUiComponent,
    SearchPurposeFormComponent
  ],
  exports: [
    SearchPurposesListUiComponent,
    SearchPurposeFormComponent
  ],
})
export class FcbParametersSearchPurposesUiModule {}
