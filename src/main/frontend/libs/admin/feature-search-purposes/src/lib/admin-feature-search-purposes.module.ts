import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersSearchPurposesDataAccessModule } from '@kyc/fcb/parameters/search-purposes/data-access';
import { FcbParametersSearchPurposesUiModule } from '@kyc/fcb/parameters/search-purposes/ui';
import { ListSearchPurposesComponent } from './list-search-purposes/list-search-purposes.component';
import { CreateSearchPurposeComponent } from './create-search-purpose/create-search-purpose.component';
import { UpdateSearchPurposeComponent } from './update-search-purpose/update-search-purpose.component';
import { DeleteSearchPurposeComponent } from './delete-search-purpose/delete-search-purpose.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersSearchPurposesDataAccessModule,
    FcbParametersSearchPurposesUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListSearchPurposesComponent },
    ]),
  ],
  declarations: [
    ListSearchPurposesComponent,
    CreateSearchPurposeComponent,
    UpdateSearchPurposeComponent,
    DeleteSearchPurposeComponent
  ],
})
export class AdminFeatureSearchPurposesModule {}
