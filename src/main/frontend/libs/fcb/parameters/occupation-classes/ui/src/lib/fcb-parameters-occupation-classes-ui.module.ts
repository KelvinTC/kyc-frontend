import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { OccupationClassesListUiComponent } from './occupation-classes-list-ui/occupation-classes-list-ui.component';
import { OccupationClassFormComponent } from './occupation-class-form/occupation-class-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    OccupationClassesListUiComponent,
    OccupationClassFormComponent
  ],
  exports: [
    OccupationClassesListUiComponent,
    OccupationClassFormComponent
  ],
})
export class FcbParametersOccupationClassesUiModule {}
