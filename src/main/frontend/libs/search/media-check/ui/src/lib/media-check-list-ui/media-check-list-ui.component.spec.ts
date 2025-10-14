import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaCheckListUiComponent } from './media-check-list-ui.component';

describe('MediaCheckListUiComponent', () => {
  let component: MediaCheckListUiComponent;
  let fixture: ComponentFixture<MediaCheckListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MediaCheckListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MediaCheckListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
