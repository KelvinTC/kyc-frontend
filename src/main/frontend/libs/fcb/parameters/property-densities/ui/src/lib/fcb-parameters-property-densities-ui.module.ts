import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { PropertyDensitiesListUiComponent } from './property-densities-list-ui/property-densities-list-ui.component';
import { PropertyDensityFormComponent } from './property-density-form/property-density-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    PropertyDensitiesListUiComponent,
    PropertyDensityFormComponent
  ],
  exports: [
    PropertyDensitiesListUiComponent,
    PropertyDensityFormComponent
  ],
})
export class FcbParametersPropertyDensitiesUiModule {}
