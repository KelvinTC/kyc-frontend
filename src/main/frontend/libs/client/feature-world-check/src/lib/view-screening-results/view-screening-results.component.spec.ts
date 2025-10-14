import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewScreeningResultsComponent } from './view-screening-results.component';

describe('ViewScreeningResultsComponent', () => {
  let component: ViewScreeningResultsComponent;
  let fixture: ComponentFixture<ViewScreeningResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewScreeningResultsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewScreeningResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
