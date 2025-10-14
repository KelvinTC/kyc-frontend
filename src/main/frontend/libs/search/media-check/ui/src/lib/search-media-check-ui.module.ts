import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { MediaCheckListUiComponent } from './media-check-list-ui/media-check-list-ui.component';
import { MediaCheckDetailsComponent } from './media-check-details/media-check-details.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    MediaCheckListUiComponent,
    MediaCheckDetailsComponent
  ],
  exports: [
    MediaCheckListUiComponent,
    MediaCheckDetailsComponent
  ],
})
export class SearchMediaCheckUiModule {}
