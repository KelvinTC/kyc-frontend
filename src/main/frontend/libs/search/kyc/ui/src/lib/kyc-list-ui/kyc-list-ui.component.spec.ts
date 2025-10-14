import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KycListUiComponent } from './kyc-list-ui.component';

describe('KycListUiComponent', () => {
  let component: KycListUiComponent;
  let fixture: ComponentFixture<KycListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KycListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KycListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
