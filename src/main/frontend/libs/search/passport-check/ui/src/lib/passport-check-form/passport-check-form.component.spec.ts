import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassportCheckFormComponent } from './passport-check-form.component';

describe('PassportCheckFormComponent', () => {
  let component: PassportCheckFormComponent;
  let fixture: ComponentFixture<PassportCheckFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassportCheckFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PassportCheckFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
