import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSearchPurposeComponent } from './create-search-purpose.component';

describe('CreateSearchPurposeComponent', () => {
  let component: CreateSearchPurposeComponent;
  let fixture: ComponentFixture<CreateSearchPurposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateSearchPurposeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateSearchPurposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
