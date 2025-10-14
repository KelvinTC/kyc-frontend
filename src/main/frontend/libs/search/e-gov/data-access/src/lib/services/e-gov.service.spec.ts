import { TestBed } from '@angular/core/testing';

import { EGovService } from './e-gov.service';

describe('EGovService', () => {
  let service: EGovService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EGovService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
