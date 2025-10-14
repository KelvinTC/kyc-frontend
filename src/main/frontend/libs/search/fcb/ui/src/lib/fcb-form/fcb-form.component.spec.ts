import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FcbFormComponent } from './fcb-form.component';

describe('FcbFormComponent', () => {
  let component: FcbFormComponent;
  let fixture: ComponentFixture<FcbFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FcbFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FcbFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
