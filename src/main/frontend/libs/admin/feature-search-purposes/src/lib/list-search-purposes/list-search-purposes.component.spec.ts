import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSearchPurposesComponent } from './list-search-purposes.component';

describe('ListSearchPurposesComponent', () => {
  let component: ListSearchPurposesComponent;
  let fixture: ComponentFixture<ListSearchPurposesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListSearchPurposesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListSearchPurposesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
