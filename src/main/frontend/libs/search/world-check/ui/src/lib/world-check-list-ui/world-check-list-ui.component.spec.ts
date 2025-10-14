import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorldCheckListUiComponent } from './world-check-list-ui.component';

describe('WorldCheckListUiComponent', () => {
  let component: WorldCheckListUiComponent;
  let fixture: ComponentFixture<WorldCheckListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WorldCheckListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WorldCheckListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
