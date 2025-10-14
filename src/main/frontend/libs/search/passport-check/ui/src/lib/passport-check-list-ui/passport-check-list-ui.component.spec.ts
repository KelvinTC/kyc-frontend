import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassportCheckListUiComponent } from './passport-check-list-ui.component';

describe('PassportCheckListUiComponent', () => {
  let component: PassportCheckListUiComponent;
  let fixture: ComponentFixture<PassportCheckListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassportCheckListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PassportCheckListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
