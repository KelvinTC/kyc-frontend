import { TestBed } from '@angular/core/testing';

import { SearchPurposesService } from './search-purposes.service';

describe('SearchPurposesService', () => {
  let service: SearchPurposesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SearchPurposesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
