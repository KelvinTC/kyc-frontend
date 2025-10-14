import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ListAuditsComponent } from './list-audits/list-audits.component';
import { AuditTrailDataAccessModule } from '@kyc/audit-trail/data-access';
import { AuditTrailUiModule } from '@kyc/audit-trail/ui';
import { ClarityModule } from '@clr/angular';
import { FormsModule } from '@angular/forms';
import { ClarityIcons, eventIcon } from '@cds/core/icon';
import { CdsModule } from '@cds/angular';
ClarityIcons.addIcons(eventIcon);

@NgModule({
  imports: [
    CommonModule,
    AuditTrailDataAccessModule,
    AuditTrailUiModule,
    ClarityModule,
    CdsModule,
    FormsModule,

    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListAuditsComponent },
    ]),
  ],
  declarations: [
    ListAuditsComponent
  ],
})
export class ClientFeatureAuditTrailModule {}
