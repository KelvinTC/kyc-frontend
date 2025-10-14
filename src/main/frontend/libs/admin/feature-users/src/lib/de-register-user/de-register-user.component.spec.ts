import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeRegisterUserComponent } from './de-register-user.component';

describe('DeRegisterUserComponent', () => {
  let component: DeRegisterUserComponent;
  let fixture: ComponentFixture<DeRegisterUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeRegisterUserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeRegisterUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
