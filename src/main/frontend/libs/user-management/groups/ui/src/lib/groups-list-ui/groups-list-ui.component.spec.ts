import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupsListUiComponent } from './groups-list-ui.component';

describe('GroupsListUiComponent', () => {
  let component: GroupsListUiComponent;
  let fixture: ComponentFixture<GroupsListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GroupsListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupsListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
