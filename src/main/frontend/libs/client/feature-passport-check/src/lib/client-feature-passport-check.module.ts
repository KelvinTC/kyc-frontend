import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { SearchPassportCheckDataAccessModule } from '@kyc/search/passport-check/data-access';
import { SearchPassportCheckUiModule } from '@kyc/search/passport-check/ui';
import { ListPassportCheckComponent } from './list-passport-check/list-passport-check.component';
import { CreatePassportCheckComponent } from './create-passport-check/create-passport-check.component';
import { ValidatePassportComponent } from './validate-passport/validate-passport.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    SearchPassportCheckDataAccessModule,
    SearchPassportCheckUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListPassportCheckComponent },
    ]),
  ],
  declarations: [
    ListPassportCheckComponent,
    CreatePassportCheckComponent,
    ValidatePassportComponent
  ],
})
export class ClientFeaturePassportCheckModule {}
