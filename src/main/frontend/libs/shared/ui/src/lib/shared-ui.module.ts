import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActionConfirmationFormComponent } from './action-confirmation-form/action-confirmation-form.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { DeactivationReasonFormComponent } from './deactivation-reason-form/deactivation-reason-form.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    ActionConfirmationFormComponent,
    DeactivationReasonFormComponent
  ],
  exports: [
    ActionConfirmationFormComponent,
    DeactivationReasonFormComponent
  ],
})
export class SharedUiModule {}
