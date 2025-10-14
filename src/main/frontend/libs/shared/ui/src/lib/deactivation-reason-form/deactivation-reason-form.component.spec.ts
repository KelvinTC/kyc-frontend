import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeactivationReasonFormComponent } from './deactivation-reason-form.component';

describe('DeactivationReasonFormComponent', () => {
  let component: DeactivationReasonFormComponent;
  let fixture: ComponentFixture<DeactivationReasonFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeactivationReasonFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeactivationReasonFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
