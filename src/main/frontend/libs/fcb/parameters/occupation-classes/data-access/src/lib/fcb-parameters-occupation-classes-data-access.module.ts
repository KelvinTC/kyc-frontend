import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromOccupationClasses from './+state/occupation-classes.reducer';
import { OccupationClassesEffects } from './+state/occupation-classes.effects';
import { OccupationClassesFacade } from './+state/occupation-classes.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromOccupationClasses.OCCUPATION_CLASSES_FEATURE_KEY,
      fromOccupationClasses.reducer
    ),
    EffectsModule.forFeature([OccupationClassesEffects]),
  ],
  providers: [OccupationClassesFacade],
})
export class FcbParametersOccupationClassesDataAccessModule {}
