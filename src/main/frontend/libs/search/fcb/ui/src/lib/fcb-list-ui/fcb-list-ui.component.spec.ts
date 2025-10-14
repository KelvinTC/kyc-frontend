import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FcbListUiComponent } from './fcb-list-ui.component';

describe('FcbListUiComponent', () => {
  let component: FcbListUiComponent;
  let fixture: ComponentFixture<FcbListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FcbListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FcbListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
