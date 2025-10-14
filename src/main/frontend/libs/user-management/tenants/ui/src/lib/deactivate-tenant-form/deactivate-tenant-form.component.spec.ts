import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeactivateTenantFormComponent } from './deactivate-tenant-form.component';

describe('DeactivateTenantFormComponent', () => {
  let component: DeactivateTenantFormComponent;
  let fixture: ComponentFixture<DeactivateTenantFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeactivateTenantFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeactivateTenantFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
