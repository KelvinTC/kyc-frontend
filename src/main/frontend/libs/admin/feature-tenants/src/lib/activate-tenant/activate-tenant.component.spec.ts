import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivateTenantComponent } from './activate-tenant.component';

describe('ActivateTenantComponent', () => {
  let component: ActivateTenantComponent;
  let fixture: ComponentFixture<ActivateTenantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActivateTenantComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ActivateTenantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
