import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorldCheckComponent } from './create-world-check.component';

describe('CreateWorldCheckComponent', () => {
  let component: CreateWorldCheckComponent;
  let fixture: ComponentFixture<CreateWorldCheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorldCheckComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorldCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
