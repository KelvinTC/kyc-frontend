import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteLoanPurposeComponent } from './delete-loan-purpose.component';

describe('DeleteLoanPurposeComponent', () => {
  let component: DeleteLoanPurposeComponent;
  let fixture: ComponentFixture<DeleteLoanPurposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteLoanPurposeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteLoanPurposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
