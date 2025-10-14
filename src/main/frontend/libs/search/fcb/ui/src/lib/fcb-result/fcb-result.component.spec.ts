import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FcbResultComponent } from './fcb-result.component';

describe('FcbResultComponent', () => {
  let component: FcbResultComponent;
  let fixture: ComponentFixture<FcbResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FcbResultComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FcbResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
