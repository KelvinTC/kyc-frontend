import { TestBed } from '@angular/core/testing';

import { PropertyDensitiesService } from './property-densities.service';

describe('PropertyDensitiesService', () => {
  let service: PropertyDensitiesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PropertyDensitiesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
