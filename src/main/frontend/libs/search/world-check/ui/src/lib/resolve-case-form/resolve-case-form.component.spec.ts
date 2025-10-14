import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolveCaseFormComponent } from './resolve-case-form.component';

describe('ResolveCaseFormComponent', () => {
  let component: ResolveCaseFormComponent;
  let fixture: ComponentFixture<ResolveCaseFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResolveCaseFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ResolveCaseFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
