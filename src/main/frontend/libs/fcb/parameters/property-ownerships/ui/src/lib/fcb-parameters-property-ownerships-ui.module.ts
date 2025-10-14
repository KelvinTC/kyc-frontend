import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { PropertyOwnershipsListUiComponent } from './property-ownerships-list-ui/property-ownerships-list-ui.component';
import { PropertyOwnershipFormComponent } from './property-ownership-form/property-ownership-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    PropertyOwnershipsListUiComponent,
    PropertyOwnershipFormComponent
  ],
  exports: [
    PropertyOwnershipsListUiComponent,
    PropertyOwnershipFormComponent
  ],
})
export class FcbParametersPropertyOwnershipsUiModule {}
