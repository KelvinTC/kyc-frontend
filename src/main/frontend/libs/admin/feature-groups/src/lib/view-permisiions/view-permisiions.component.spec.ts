import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPermisiionsComponent } from './view-permisiions.component';

describe('ViewPermisiionsComponent', () => {
  let component: ViewPermisiionsComponent;
  let fixture: ComponentFixture<ViewPermisiionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewPermisiionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewPermisiionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
