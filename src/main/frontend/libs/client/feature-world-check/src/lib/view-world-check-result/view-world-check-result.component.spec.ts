import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewWorldCheckResultComponent } from './view-world-check-result.component';

describe('ViewWorldCheckResultComponent', () => {
  let component: ViewWorldCheckResultComponent;
  let fixture: ComponentFixture<ViewWorldCheckResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewWorldCheckResultComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewWorldCheckResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
