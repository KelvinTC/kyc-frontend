import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEGovComponent } from './create-e-gov.component';

describe('CreateEGovComponent', () => {
  let component: CreateEGovComponent;
  let fixture: ComponentFixture<CreateEGovComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateEGovComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEGovComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
