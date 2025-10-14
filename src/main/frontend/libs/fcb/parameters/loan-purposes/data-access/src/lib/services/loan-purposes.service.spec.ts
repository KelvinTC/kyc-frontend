import { TestBed } from '@angular/core/testing';

import { LoanPurposesService } from './loan-purposes.service';

describe('LoanPurposesService', () => {
  let service: LoanPurposesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoanPurposesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
