import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePassportCheckComponent } from './create-passport-check.component';

describe('CreatePassportCheckComponent', () => {
  let component: CreatePassportCheckComponent;
  let fixture: ComponentFixture<CreatePassportCheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreatePassportCheckComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatePassportCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
