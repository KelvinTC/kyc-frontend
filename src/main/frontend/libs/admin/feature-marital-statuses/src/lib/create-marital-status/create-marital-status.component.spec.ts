import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMaritalStatusComponent } from './create-marital-status.component';

describe('CreateMaritalStatusComponent', () => {
  let component: CreateMaritalStatusComponent;
  let fixture: ComponentFixture<CreateMaritalStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateMaritalStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateMaritalStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
