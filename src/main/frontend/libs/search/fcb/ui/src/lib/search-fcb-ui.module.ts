import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { FcbDetailsComponent } from './fcb-details/fcb-details.component';
import { FcbFormComponent } from './fcb-form/fcb-form.component';
import { FcbListUiComponent } from './fcb-list-ui/fcb-list-ui.component';
import { FcbResultComponent } from './fcb-result/fcb-result.component';
import { FcbListDetailViewComponent } from './fcb-list-detail-view/fcb-list-detail-view.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    FcbDetailsComponent,
    FcbFormComponent,
    FcbListUiComponent,
    FcbResultComponent,
    FcbListDetailViewComponent
  ],
  exports: [
    FcbDetailsComponent,
    FcbFormComponent,
    FcbListUiComponent,
    FcbResultComponent,
    FcbListDetailViewComponent
  ],
})
export class SearchFcbUiModule {}
