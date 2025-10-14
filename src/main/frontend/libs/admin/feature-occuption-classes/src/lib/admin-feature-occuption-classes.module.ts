import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersOccupationClassesDataAccessModule } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { FcbParametersOccupationClassesUiModule } from '@kyc/fcb/parameters/occupation-classes/ui';
import { ListOccupationClassesComponent } from './list-occupation-classes/list-occupation-classes.component';
import { CreateOccupationClassComponent } from './create-occupation-class/create-occupation-class.component';
import { UpdateOccupationClassComponent } from './update-occupation-class/update-occupation-class.component';
import { DeleteOccupationClassComponent } from './delete-occupation-class/delete-occupation-class.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersOccupationClassesDataAccessModule,
    FcbParametersOccupationClassesUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListOccupationClassesComponent },
    ]),
  ],
  declarations: [
    ListOccupationClassesComponent,
    CreateOccupationClassComponent,
    UpdateOccupationClassComponent,
    DeleteOccupationClassComponent
  ],
})
export class AdminFeatureOccuptionClassesModule {}
