import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { DashboardContainerComponent } from './dashboard-container/dashboard-container.component';
import { ChartsModule } from 'ng2-charts';


@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    ChartsModule,
    RouterModule.forChild([
      { path: '', component: DashboardContainerComponent },
    ]),
  ],
  declarations: [
    DashboardContainerComponent
  ],
})
export class ClientFeatureDashboardModule {}
