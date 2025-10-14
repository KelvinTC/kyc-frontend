import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalariesListUiComponent } from './salaries-list-ui.component';

describe('SalariesListUiComponent', () => {
  let component: SalariesListUiComponent;
  let fixture: ComponentFixture<SalariesListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SalariesListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SalariesListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
