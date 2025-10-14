import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidatePassportComponent } from './validate-passport.component';

describe('ValidatePassportComponent', () => {
  let component: ValidatePassportComponent;
  let fixture: ComponentFixture<ValidatePassportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidatePassportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ValidatePassportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
