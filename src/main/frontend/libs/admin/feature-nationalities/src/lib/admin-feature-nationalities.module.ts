import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersNationalitiesDataAccessModule } from '@kyc/fcb/parameters/nationalities/data-access';
import { FcbParametersNationalitiesUiModule } from '@kyc/fcb/parameters/nationalities/ui';
import { ListNationalitiesComponent } from './list-nationalities/list-nationalities.component';
import { CreateNationalityComponent } from './create-nationality/create-nationality.component';
import { UpdateNationalityComponent } from './update-nationality/update-nationality.component';
import { DeleteNationalityComponent } from './delete-nationality/delete-nationality.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersNationalitiesDataAccessModule,
    FcbParametersNationalitiesUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListNationalitiesComponent },
    ]),
  ],
  declarations: [
    ListNationalitiesComponent,
    CreateNationalityComponent,
    UpdateNationalityComponent,
    DeleteNationalityComponent
  ],
})
export class AdminFeatureNationalitiesModule {}
