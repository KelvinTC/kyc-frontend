import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromWorldCheckRelationships from './+state/world-check-relationships.reducer';
import { WorldCheckRelationshipsEffects } from './+state/world-check-relationships.effects';
import { WorldCheckRelationshipsFacade } from './+state/world-check-relationships.facade';

@NgModule({
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromWorldCheckRelationships.WORLD_CHECK_RELATIONSHIPS_FEATURE_KEY,
      fromWorldCheckRelationships.reducer
    ),
    EffectsModule.forFeature([WorldCheckRelationshipsEffects]),
  ],
  providers: [WorldCheckRelationshipsFacade],
})
export class SearchWorldCheckRelationshipsDataAccessModule {}
