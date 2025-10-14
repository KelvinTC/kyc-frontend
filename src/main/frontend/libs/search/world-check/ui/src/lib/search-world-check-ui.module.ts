import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { WorldCheckDetailsComponent } from './world-check-details/world-check-details.component';
import { WorldCheckFormComponent } from './world-check-form/world-check-form.component';
import { WorldCheckListUiComponent } from './world-check-list-ui/world-check-list-ui.component';
import { ResolveCaseFormComponent } from './resolve-case-form/resolve-case-form.component';
import { ResolveResultFormComponent } from './resolve-result-form/resolve-result-form.component';
import { WorldCheckCorporateFormComponent } from './world-check-corporate-form/world-check-corporate-form.component';
import { WorldCheckResultDetailsComponent } from './world-check-result-details/world-check-result-details.component';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [
    WorldCheckDetailsComponent,
    WorldCheckFormComponent,
    WorldCheckListUiComponent,
    ResolveCaseFormComponent,
    ResolveResultFormComponent,
    WorldCheckCorporateFormComponent,
    WorldCheckResultDetailsComponent
  ],
  exports: [
    WorldCheckDetailsComponent,
    WorldCheckFormComponent,
    WorldCheckListUiComponent,
    ResolveCaseFormComponent,
    ResolveResultFormComponent,
    WorldCheckCorporateFormComponent,
    WorldCheckResultDetailsComponent
  ],
})
export class SearchWorldCheckUiModule {}
