import { TestBed } from '@angular/core/testing';

import { PropertyOwnershipsService } from './property-ownerships.service';

describe('PropertyOwnershipsService', () => {
  let service: PropertyOwnershipsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PropertyOwnershipsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
