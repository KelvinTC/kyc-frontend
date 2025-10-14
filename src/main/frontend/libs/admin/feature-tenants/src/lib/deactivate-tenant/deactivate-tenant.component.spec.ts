import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeactivateTenantComponent } from './deactivate-tenant.component';

describe('DeactivateTenantComponent', () => {
  let component: DeactivateTenantComponent;
  let fixture: ComponentFixture<DeactivateTenantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeactivateTenantComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeactivateTenantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
