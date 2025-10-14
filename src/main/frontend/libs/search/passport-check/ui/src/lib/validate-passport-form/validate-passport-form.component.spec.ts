import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidatePassportFormComponent } from './validate-passport-form.component';

describe('ValidatePassportFormComponent', () => {
  let component: ValidatePassportFormComponent;
  let fixture: ComponentFixture<ValidatePassportFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidatePassportFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ValidatePassportFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
