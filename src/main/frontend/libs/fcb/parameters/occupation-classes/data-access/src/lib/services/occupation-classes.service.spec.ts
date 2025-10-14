import { TestBed } from '@angular/core/testing';

import { OccupationClassesService } from './occupation-classes.service';

describe('OccupationClassesService', () => {
  let service: OccupationClassesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OccupationClassesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
