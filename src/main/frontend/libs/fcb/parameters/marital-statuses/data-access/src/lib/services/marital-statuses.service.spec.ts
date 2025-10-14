import { TestBed } from '@angular/core/testing';

import { MaritalStatusesService } from './marital-statuses.service';

describe('MaritalStatusesService', () => {
  let service: MaritalStatusesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MaritalStatusesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
