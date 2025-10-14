import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { NgxGraphModule } from '@swimlane/ngx-graph';
import { WorldCheckProfileDetailsComponent } from './world-check-profile-details/world-check-profile-details.component';
import { ConnectionAnalyzerUiComponent } from './connection-analyzer-ui/connection-analyzer-ui.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule, NgxGraphModule],
  declarations: [
    WorldCheckProfileDetailsComponent,
    ConnectionAnalyzerUiComponent
  ],
  exports: [
    WorldCheckProfileDetailsComponent,
    ConnectionAnalyzerUiComponent
  ],
})
export class SearchWorldCheckRelationshipsUiModule {}
