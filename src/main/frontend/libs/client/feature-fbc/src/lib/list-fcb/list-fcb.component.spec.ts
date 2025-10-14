import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListFcbComponent } from './list-fcb.component';

describe('ListFcbComponent', () => {
  let component: ListFcbComponent;
  let fixture: ComponentFixture<ListFcbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListFcbComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListFcbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
