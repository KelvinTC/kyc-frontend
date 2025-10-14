import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolveCaseComponent } from './resolve-case.component';

describe('ResolveCaseComponent', () => {
  let component: ResolveCaseComponent;
  let fixture: ComponentFixture<ResolveCaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResolveCaseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ResolveCaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
