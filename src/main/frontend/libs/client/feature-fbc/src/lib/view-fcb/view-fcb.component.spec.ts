import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFcbComponent } from './view-fcb.component';

describe('ViewFcbComponent', () => {
  let component: ViewFcbComponent;
  let fixture: ComponentFixture<ViewFcbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewFcbComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewFcbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
