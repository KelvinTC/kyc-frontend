import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListLoanPurposesComponent } from './list-loan-purposes.component';

describe('ListLoanPurposesComponent', () => {
  let component: ListLoanPurposesComponent;
  let fixture: ComponentFixture<ListLoanPurposesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListLoanPurposesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListLoanPurposesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
