import { TestBed } from '@angular/core/testing';

import { GroupPermissionsService } from './group-permissions.service';

describe('GroupPermissionsService', () => {
  let service: GroupPermissionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GroupPermissionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
