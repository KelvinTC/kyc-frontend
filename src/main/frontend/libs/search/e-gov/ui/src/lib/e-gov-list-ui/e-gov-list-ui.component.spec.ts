import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EGovListUiComponent } from './e-gov-list-ui.component';

describe('EGovListUiComponent', () => {
  let component: EGovListUiComponent;
  let fixture: ComponentFixture<EGovListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EGovListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EGovListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
