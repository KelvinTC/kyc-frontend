import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEGovComponent } from './list-e-gov.component';

describe('ListEGovComponent', () => {
  let component: ListEGovComponent;
  let fixture: ComponentFixture<ListEGovComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListEGovComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListEGovComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
