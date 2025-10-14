import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersPropertyOwnershipsDataAccessModule } from '@kyc/fcb/parameters/property-ownerships/data-access';
import { FcbParametersPropertyOwnershipsUiModule } from '@kyc/fcb/parameters/property-ownerships/ui';
import { ListPropertyOwnershipsComponent } from './list-property-ownerships/list-property-ownerships.component';
import { CreatePropertyOwnershipComponent } from './create-property-ownership/create-property-ownership.component';
import { UpdatePropertyOwnershipComponent } from './update-property-ownership/update-property-ownership.component';
import { DeletePropertyOwnershipComponent } from './delete-property-ownership/delete-property-ownership.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersPropertyOwnershipsDataAccessModule,
    FcbParametersPropertyOwnershipsUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListPropertyOwnershipsComponent },
    ]),
  ],
  declarations: [
    ListPropertyOwnershipsComponent,
    CreatePropertyOwnershipComponent,
    UpdatePropertyOwnershipComponent,
    DeletePropertyOwnershipComponent
  ],
})
export class AdminFeaturePropertyOwnershipsModule {}
