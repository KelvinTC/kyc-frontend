import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCreateTenantUserComponent } from './admin-create-tenant-user.component';

describe('AdminCreateTenantUserComponent', () => {
  let component: AdminCreateTenantUserComponent;
  let fixture: ComponentFixture<AdminCreateTenantUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminCreateTenantUserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminCreateTenantUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
