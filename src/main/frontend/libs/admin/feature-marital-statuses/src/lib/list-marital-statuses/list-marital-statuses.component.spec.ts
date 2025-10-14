import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMaritalStatusesComponent } from './list-marital-statuses.component';

describe('ListMaritalStatusesComponent', () => {
  let component: ListMaritalStatusesComponent;
  let fixture: ComponentFixture<ListMaritalStatusesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListMaritalStatusesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListMaritalStatusesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
