import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateLoanPurposeComponent } from './create-loan-purpose.component';

describe('CreateLoanPurposeComponent', () => {
  let component: CreateLoanPurposeComponent;
  let fixture: ComponentFixture<CreateLoanPurposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateLoanPurposeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateLoanPurposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
