import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EGovDetailsComponent } from './e-gov-details.component';

describe('EGovDetailsComponent', () => {
  let component: EGovDetailsComponent;
  let fixture: ComponentFixture<EGovDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EGovDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EGovDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
