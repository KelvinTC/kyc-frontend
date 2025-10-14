import { TestBed } from '@angular/core/testing';

import { EmployerIndustriesService } from './employer-industries.service';

describe('EmployerIndustriesService', () => {
  let service: EmployerIndustriesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployerIndustriesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
