import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListNationalitiesComponent } from './list-nationalities.component';

describe('ListNationalitiesComponent', () => {
  let component: ListNationalitiesComponent;
  let fixture: ComponentFixture<ListNationalitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListNationalitiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListNationalitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
