import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { SearchWorldCheckDataAccessModule } from '@kyc/search/world-check/data-access';
import { SearchWorldCheckUiModule } from '@kyc/search/world-check/ui';
import { SearchWorldCheckRelationshipsDataAccessModule } from '@kyc/search/world-check-relationships/data-access';
import { SearchWorldCheckRelationshipsUiModule } from '@kyc/search/world-check-relationships/ui';
import { ListWorldCheckComponent } from './list-world-check/list-world-check.component';
import { CreateWorldCheckComponent } from './create-world-check/create-world-check.component';
import { ViewScreeningResultsComponent } from './view-screening-results/view-screening-results.component';
import { ResolveCaseComponent } from './resolve-case/resolve-case.component';
import { ResolveResultComponent } from './resolve-result/resolve-result.component';
import { CorporateCheckComponent } from './corporate-check/corporate-check.component';
import { ActivateOngoingScreeningComponent } from './activate-ongoing-screening/activate-ongoing-screening.component';
import { DisableOngoingScreeningComponent } from './disable-ongoing-screening/disable-ongoing-screening.component';
import { ListWorldCheckOngoingComponent } from './list-world-check-ongoing/list-world-check-ongoing.component';
import { ViewWorldCheckResultComponent } from './view-world-check-result/view-world-check-result.component';
import { ListMediaCheckComponent } from './media-check/list-media-check/list-media-check.component';
import { ViewMediaCheckComponent } from './media-check/view-media-check/view-media-check.component';
import { SearchMediaCheckDataAccessModule } from '@kyc/search/media-check/data-access';
import { SearchMediaCheckUiModule } from '@kyc/search/media-check/ui';
import { SearchPassportCheckDataAccessModule } from '@kyc/search/passport-check/data-access';
import { SearchPassportCheckUiModule } from '@kyc/search/passport-check/ui';
import { ListPassportCheckComponent } from './passport-check/list-passport-check/list-passport-check.component';
import { CreatePassportCheckComponent } from './passport-check/create-passport-check/create-passport-check.component';
import { WorldCheckGuard } from './guards/world-check.guard';
import { MediaCheckGuard } from './guards/media-check.guard';
import { ConnectionRiskAnalyzerComponent } from './connection-risk-analyzer/connection-risk-analyzer.component';
import { ValidatePassportComponent } from './passport-check/validate-passport/validate-passport.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    SearchWorldCheckDataAccessModule,
    SearchWorldCheckUiModule,
    SearchWorldCheckRelationshipsDataAccessModule,
    SearchWorldCheckRelationshipsUiModule,
    SearchMediaCheckDataAccessModule,
    SearchMediaCheckUiModule,
    SearchPassportCheckDataAccessModule,
    SearchPassportCheckUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListWorldCheckComponent },
      { 
        path: ':caseSystemId', 
        component: ViewScreeningResultsComponent,
        canActivate: [WorldCheckGuard],
       },
      { 
        path: ':caseSystemId/results/:resultId', 
        component: ViewWorldCheckResultComponent
      },
      { 
        path: ':caseSystemId/results/:resultId/connections', 
        component: ConnectionRiskAnalyzerComponent
      },
      { 
        path: ':caseSystemId/media-check', 
        pathMatch: 'full',
        component: ListMediaCheckComponent,
      },
      { 
        path: ':caseSystemId/media-check/:articleId', 
        pathMatch: 'full',
        canActivate: [MediaCheckGuard],
        component: ViewMediaCheckComponent
      },
    ]),
  ],
  declarations: [
    ListWorldCheckComponent,
    CreateWorldCheckComponent,
    ViewScreeningResultsComponent,
    ResolveCaseComponent,
    ResolveResultComponent,
    CorporateCheckComponent,
    ActivateOngoingScreeningComponent,
    DisableOngoingScreeningComponent,
    ListWorldCheckOngoingComponent,
    ViewWorldCheckResultComponent,
    ListMediaCheckComponent,
    ViewMediaCheckComponent,
    ListPassportCheckComponent,
    CreatePassportCheckComponent,
    ConnectionRiskAnalyzerComponent,
    ValidatePassportComponent
  ],
  providers: [
    WorldCheckGuard,
    MediaCheckGuard
  ]
})
export class ClientFeatureWorldCheckModule {}
