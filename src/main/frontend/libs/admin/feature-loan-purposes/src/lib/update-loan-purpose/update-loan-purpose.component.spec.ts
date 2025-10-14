import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateLoanPurposeComponent } from './update-loan-purpose.component';

describe('UpdateLoanPurposeComponent', () => {
  let component: UpdateLoanPurposeComponent;
  let fixture: ComponentFixture<UpdateLoanPurposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateLoanPurposeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateLoanPurposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
