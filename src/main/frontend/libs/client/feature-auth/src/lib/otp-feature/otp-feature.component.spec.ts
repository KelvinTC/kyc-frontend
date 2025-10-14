import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtpFeatureComponent } from './otp-feature.component';

describe('OtpFeatureComponent', () => {
  let component: OtpFeatureComponent;
  let fixture: ComponentFixture<OtpFeatureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OtpFeatureComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OtpFeatureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
