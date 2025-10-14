import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermissionsListUiComponent } from './permissions-list-ui.component';

describe('PermissionsListUiComponent', () => {
  let component: PermissionsListUiComponent;
  let fixture: ComponentFixture<PermissionsListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PermissionsListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PermissionsListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
