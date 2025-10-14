import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateSearchPurposeComponent } from './update-search-purpose.component';

describe('UpdateSearchPurposeComponent', () => {
  let component: UpdateSearchPurposeComponent;
  let fixture: ComponentFixture<UpdateSearchPurposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateSearchPurposeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateSearchPurposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
