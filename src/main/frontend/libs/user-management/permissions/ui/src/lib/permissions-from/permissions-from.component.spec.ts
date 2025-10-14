import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermissionsFromComponent } from './permissions-from.component';

describe('PermissionsFromComponent', () => {
  let component: PermissionsFromComponent;
  let fixture: ComponentFixture<PermissionsFromComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PermissionsFromComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PermissionsFromComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
