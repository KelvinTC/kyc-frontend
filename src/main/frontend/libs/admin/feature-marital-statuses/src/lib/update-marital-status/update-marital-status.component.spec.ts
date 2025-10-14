import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateMaritalStatusComponent } from './update-marital-status.component';

describe('UpdateMaritalStatusComponent', () => {
  let component: UpdateMaritalStatusComponent;
  let fixture: ComponentFixture<UpdateMaritalStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateMaritalStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateMaritalStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
