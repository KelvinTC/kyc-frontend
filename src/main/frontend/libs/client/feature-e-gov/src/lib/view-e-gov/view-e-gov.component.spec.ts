import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEGovComponent } from './view-e-gov.component';

describe('ViewEGovComponent', () => {
  let component: ViewEGovComponent;
  let fixture: ComponentFixture<ViewEGovComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewEGovComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewEGovComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
