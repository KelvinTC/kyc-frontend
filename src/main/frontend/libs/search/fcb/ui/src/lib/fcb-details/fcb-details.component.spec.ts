import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FcbDetailsComponent } from './fcb-details.component';

describe('FcbDetailsComponent', () => {
  let component: FcbDetailsComponent;
  let fixture: ComponentFixture<FcbDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FcbDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FcbDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
