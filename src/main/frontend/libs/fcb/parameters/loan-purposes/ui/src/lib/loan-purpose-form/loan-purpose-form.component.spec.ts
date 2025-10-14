import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanPurposeFormComponent } from './loan-purpose-form.component';

describe('LoanPurposeFormComponent', () => {
  let component: LoanPurposeFormComponent;
  let fixture: ComponentFixture<LoanPurposeFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanPurposeFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanPurposeFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
