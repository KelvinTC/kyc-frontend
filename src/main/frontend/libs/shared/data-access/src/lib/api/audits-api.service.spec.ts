import { TestBed } from '@angular/core/testing';

import { AuditsApiService } from './audits-api.service';

describe('AuditsApiService', () => {
  let service: AuditsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuditsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
