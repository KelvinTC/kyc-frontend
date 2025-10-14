import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { AuditsListUiComponent } from './audits-list-ui/audits-list-ui.component';
import { AuditsDetailsComponent } from './audits-details/audits-details.component';

@NgModule({
  imports: [CommonModule, ClarityModule],
  declarations: [
    AuditsListUiComponent,
    AuditsDetailsComponent
  ],
  exports: [
    AuditsListUiComponent,
    AuditsDetailsComponent
  ],
})
export class AuditTrailUiModule {}
