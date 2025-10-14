import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanPurposesListUiComponent } from './loan-purposes-list-ui.component';

describe('LoanPurposesListUiComponent', () => {
  let component: LoanPurposesListUiComponent;
  let fixture: ComponentFixture<LoanPurposesListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanPurposesListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanPurposesListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
