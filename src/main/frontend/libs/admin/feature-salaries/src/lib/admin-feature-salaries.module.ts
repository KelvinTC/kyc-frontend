import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { SharedUiModule } from '@kyc/shared/ui';
import { FcbParametersSalariesDataAccessModule } from '@kyc/fcb/parameters/salaries/data-access';
import { FcbParametersSalariesUiModule } from '@kyc/fcb/parameters/salaries/ui';
import { ListSalariesComponent } from './list-salaries/list-salaries.component';
import { CreateSalaryComponent } from './create-salary/create-salary.component';
import { UpdateSalaryComponent } from './update-salary/update-salary.component';
import { DeleteSalaryComponent } from './delete-salary/delete-salary.component';

@NgModule({
  imports: [
    CommonModule,
    ClarityModule,
    SharedUiModule,
    FcbParametersSalariesDataAccessModule,
    FcbParametersSalariesUiModule,
    RouterModule.forChild([
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListSalariesComponent },
    ]),
  ],
  declarations: [
    ListSalariesComponent,
    CreateSalaryComponent,
    UpdateSalaryComponent,
    DeleteSalaryComponent
  ],
})
export class AdminFeatureSalariesModule {}
