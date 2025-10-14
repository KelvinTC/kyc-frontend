import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFcbComponent } from './create-fcb.component';

describe('CreateFcbComponent', () => {
  let component: CreateFcbComponent;
  let fixture: ComponentFixture<CreateFcbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateFcbComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateFcbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
