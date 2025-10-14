import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EGovFormComponent } from './e-gov-form.component';

describe('EGovFormComponent', () => {
  let component: EGovFormComponent;
  let fixture: ComponentFixture<EGovFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EGovFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EGovFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
