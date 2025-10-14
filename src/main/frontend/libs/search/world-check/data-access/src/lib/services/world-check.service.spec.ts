import { TestBed } from '@angular/core/testing';

import { WorldCheckService } from './world-check.service';

describe('WorldCheckService', () => {
  let service: WorldCheckService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorldCheckService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
