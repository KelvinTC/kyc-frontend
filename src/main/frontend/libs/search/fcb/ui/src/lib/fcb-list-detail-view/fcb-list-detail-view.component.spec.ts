import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FcbListDetailViewComponent } from './fcb-list-detail-view.component';

describe('FcbListDetailViewComponent', () => {
  let component: FcbListDetailViewComponent;
  let fixture: ComponentFixture<FcbListDetailViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FcbListDetailViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FcbListDetailViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
