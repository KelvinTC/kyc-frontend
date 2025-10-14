import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCreateUserFromComponent } from './admin-create-user-from.component';

describe('AdminCreateUserFromComponent', () => {
  let component: AdminCreateUserFromComponent;
  let fixture: ComponentFixture<AdminCreateUserFromComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminCreateUserFromComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminCreateUserFromComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
