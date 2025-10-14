import { TestBed } from '@angular/core/testing';

import { WorldCheckRelationshipsService } from './world-check-relationships.service';

describe('WorldCheckRelationshipsService', () => {
  let service: WorldCheckRelationshipsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorldCheckRelationshipsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
