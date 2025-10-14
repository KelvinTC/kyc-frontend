import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassportCheckDetailsComponent } from './passport-check-details.component';

describe('PassportCheckDetailsComponent', () => {
  let component: PassportCheckDetailsComponent;
  let fixture: ComponentFixture<PassportCheckDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassportCheckDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PassportCheckDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
