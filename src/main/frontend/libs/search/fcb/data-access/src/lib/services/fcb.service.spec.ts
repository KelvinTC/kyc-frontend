import { TestBed } from '@angular/core/testing';

import { FcbService } from './fcb.service';

describe('FcbService', () => {
  let service: FcbService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FcbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
