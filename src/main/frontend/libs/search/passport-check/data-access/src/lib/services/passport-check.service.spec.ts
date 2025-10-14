import { TestBed } from '@angular/core/testing';

import { PassportCheckService } from './passport-check.service';

describe('PassportCheckService', () => {
  let service: PassportCheckService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PassportCheckService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
