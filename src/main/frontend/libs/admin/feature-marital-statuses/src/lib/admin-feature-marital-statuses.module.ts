import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListMaritalStatusesComponent } from './list-marital-statuses/list-marital-statuses.component';
import { CreateMaritalStatusComponent } from './create-marital-status/create-marital-status.component';
import { UpdateMaritalStatusComponent } from './update-marital-status/update-marital-status.component';
import { DeleteMaritalStatusComponent } from './delete-marital-status/delete-marital-status.component';

@NgModule({
  imports: [CommonModule],
  declarations: [
    ListMaritalStatusesComponent,
    CreateMaritalStatusComponent,
    UpdateMaritalStatusComponent,
    DeleteMaritalStatusComponent
  ],
})
export class AdminFeatureMaritalStatusesModule {}
