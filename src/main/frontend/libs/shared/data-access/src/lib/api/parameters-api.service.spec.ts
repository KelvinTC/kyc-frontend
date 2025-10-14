import { TestBed } from '@angular/core/testing';

import { ParametersApiService } from './parameters-api.service';

describe('ParametersApiService', () => {
  let service: ParametersApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ParametersApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
