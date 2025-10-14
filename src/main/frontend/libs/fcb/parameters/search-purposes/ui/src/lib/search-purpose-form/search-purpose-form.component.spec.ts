import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchPurposeFormComponent } from './search-purpose-form.component';

describe('SearchPurposeFormComponent', () => {
  let component: SearchPurposeFormComponent;
  let fixture: ComponentFixture<SearchPurposeFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchPurposeFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchPurposeFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
